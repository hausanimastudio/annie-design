import { NextResponse } from "next/server";
import sharp from "sharp";
import { findMatchingProducts } from "./mockCatalog";

export const runtime = "nodejs";

const MODEL = "openai/gpt-4o-mini";
const MAX_BYTES = 12 * 1024 * 1024;
const MAX_PIXELS = 25_000_000;
const MIN_CONFIDENCE = 0.35;
const DETECTABLE_LABELS = new Set([
  // 🛋️ Seating & Core Structural Furniture
  "sofa", "couch", "armchair", "chair", "bench", "stool", "ottoman", "daybed", "chaise lounge",
  "dining table", "coffee table", "side table", "end table", "desk", "console table", "nightstand",
  "credenza", "buffet", "bar cart", "accent chair", "lounge chair", "pouf", "love seat", "sectional sofa", "bed", "bedframe", 

  // 🗄️ Cabinetry, Built-ins & Architectural Woodworking
  "cabinet", "sideboard", "bookcase", "shelf", "sideboard cabinet", "shelving unit", "wardrobe", "chest of drawers",
  "display cabinet", "built-in shelving", "pantry cabinet", "floating shelf", "wall shelf", "vanity", "media console",

  // 💡 Lighting Fixtures & Lamps
  "lamp", "table lamp", "floor lamp", "sconce", "wall lamp", "chandelier", "pendant light", 
  "hanging light", "ceiling light", "ceiling lamp", "lantern", "lantern lamp", "track lighting",
  "recessed light", "flush mount", "desk lamp", "arc lamp", "paper lamp", "woven lamp",

  // 🖼️ Art, Decor & Accents
  "painting", "wall art", "photo frame", "picture frame", "poster", "mirror", "wall mirror",
  "vase", "sculpture", "statue", "candle", "candle holder", "clock", "wall clock", "tray",
  "tapestry", "decorative bowl", "bookend", "ceramic vessel", "basket", "woven basket",

  // 🧵 Textiles, Fabrics & Soft Goods
  "rug", "carpet", "area rug", "jute rug", "runner rug", "curtain", "drapes", "blind", 
  "shades", "throw pillow", "cushion", "blanket", "throw blanket", "bedding", "duvet", "upholstery",

  // 🌿 Plants, Florals & Biophilic Elements
  "plant", "potted plant", "indoor plant", "tree", "flowers", "dried flowers", "pampas grass",
  "planter", "hanging plant", "succulent", "vase arrangement",

  // 🌬️ Household Machinery, hardware & Elements
  "fan", "ceiling fan", "standing fan", "fireplace", "radiator", "screen", "room divider",
  "folding screen", "door handle", "cabinet hardware", "faucet", "hardware",

  // 🧱 Materials & Texture Accents (Helps AI describe what it's looking at)
  "rattan", "wicker", "bamboo", "cane", "terrazzo", "marble", "travertine", "concrete", 
  "wood grain", "brass accent", "chrome", "boucle fabric", "velvet", "linen", "leather"
]);
/** Bounds are percentages (0–100) of the displayed image. */
export interface CoordinateBounds {
  xmin: number;
  ymin: number;
  xmax: number;
  ymax: number;
}

export interface DetectRequestBody {
  imageUrl: string;
  bounds?: CoordinateBounds;
}

interface VisionItem {
  label: string;
  confidence: number;
  box: CoordinateBounds;
}

interface PreparedImage {
  dataUrl: string;
  width: number;
  height: number;
  crop: CoordinateBounds;
}

function jsonError(error: string, status: number, message: string) {
  return NextResponse.json({ error, message }, { status });
}

function validBounds(value: unknown): value is CoordinateBounds {
  if (!value || typeof value !== "object") return false;
  const b = value as Record<string, unknown>;
  if (!["xmin", "ymin", "xmax", "ymax"].every((key) => typeof b[key] === "number" && Number.isFinite(b[key]))) return false;
  const { xmin, ymin, xmax, ymax } = b as unknown as CoordinateBounds;
  return xmin >= 0 && ymin >= 0 && xmax <= 100 && ymax <= 100 && xmin < xmax && ymin < ymax;
}

async function getImageBytes(imageUrl: string): Promise<Buffer> {
  const dataMatch = /^data:image\/(?:jpeg|jpg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/i.exec(imageUrl);
  if (dataMatch) {
    const bytes = Buffer.from(dataMatch[1], "base64");
    if (!bytes.length || bytes.length > MAX_BYTES) throw new Error("Image must be non-empty and no larger than 12 MB.");
    return bytes;
  }

  let url: URL;
  try {
    url = new URL(imageUrl);
  } catch {
    throw new Error("imageUrl must be a supported image data URL or HTTPS URL.");
  }
  if (url.protocol !== "https:") throw new Error("Remote image URLs must use HTTPS.");
  const allowlist = (process.env.DETECT_ALLOWED_IMAGE_HOSTS ?? "").split(",").map((host) => host.trim().toLowerCase()).filter(Boolean);
  if (!allowlist.includes(url.hostname.toLowerCase())) throw new Error("Image host is not configured for detection.");

  const response = await fetch(url, {
    headers: { Accept: "image/jpeg,image/png,image/webp" },
    signal: AbortSignal.timeout(15_000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(`Image host returned HTTP ${response.status}.`);
  const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (!type || !["image/jpeg", "image/png", "image/webp"].includes(type)) throw new Error("Image URL must return JPEG, PNG, or WebP.");
  if (Number(response.headers.get("content-length") ?? 0) > MAX_BYTES) throw new Error("Image must be no larger than 12 MB.");
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length || bytes.length > MAX_BYTES) throw new Error("Image must be non-empty and no larger than 12 MB.");
  return bytes;
}

async function prepareImage(imageUrl: string, requestedBounds: CoordinateBounds): Promise<PreparedImage> {
  const source = await getImageBytes(imageUrl);
  const normalized = await sharp(source, { limitInputPixels: MAX_PIXELS }).rotate().jpeg({ quality: 90 }).toBuffer({ resolveWithObject: true });
  const width = normalized.info.width;
  const height = normalized.info.height;
  const left = Math.floor((requestedBounds.xmin / 100) * width);
  const top = Math.floor((requestedBounds.ymin / 100) * height);
  const right = Math.max(left + 1, Math.min(width, Math.ceil((requestedBounds.xmax / 100) * width)));
  const bottom = Math.max(top + 1, Math.min(height, Math.ceil((requestedBounds.ymax / 100) * height)));
  const pixelCrop = { left, top, width: right - left, height: bottom - top };
  const cropBuffer = await sharp(normalized.data).extract(pixelCrop).jpeg({ quality: 90 }).toBuffer();

  return {
    dataUrl: `data:image/jpeg;base64,${cropBuffer.toString("base64")}`,
    width,
    height,
    crop: {
      xmin: (left / width) * 100,
      ymin: (top / height) * 100,
      xmax: (right / width) * 100,
      ymax: (bottom / height) * 100,
    },
  };
}

function parseVisionItems(value: unknown): VisionItem[] | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const items = (value as Record<string, unknown>).items;
  if (!Array.isArray(items)) return null;
  const parsed: VisionItem[] = [];
  for (const value of items) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    const item = value as Record<string, unknown>;
    const box = item.box as Record<string, unknown> | undefined;
    if (
      typeof item.label !== "string" || typeof item.confidence !== "number" || !Number.isFinite(item.confidence) ||
      !box || !["xmin", "ymin", "xmax", "ymax"].every((key) => typeof box[key] === "number" && Number.isFinite(box[key]))
    ) return null;
    const coordinates = box as unknown as CoordinateBounds;
    if (!validBounds(coordinates)) return null;
    parsed.push({ label: item.label, confidence: item.confidence, box: coordinates });
  }
  return parsed;
}

function extractOutputText(response: unknown): string | null {
  if (!response || typeof response !== "object") return null;
  const choices = (response as Record<string, unknown>).choices;
  if (!Array.isArray(choices) || !choices[0] || typeof choices[0] !== "object") return null;
  const message = (choices[0] as Record<string, unknown>).message;
  if (!message || typeof message !== "object") return null;
  const content = (message as Record<string, unknown>).content;
  return typeof content === "string" ? content : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("invalid_json", 400, "Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") return jsonError("invalid_body", 400, "Request body must be a JSON object.");
  const input = body as Record<string, unknown>;
  if (typeof input.imageUrl !== "string" || !input.imageUrl.trim()) return jsonError("missing_image_url", 400, "imageUrl is required.");
  if (input.imageUrl.length > MAX_BYTES * 2) return jsonError("image_too_large", 413, "imageUrl is too large.");
  if (input.bounds !== undefined && !validBounds(input.bounds)) {
    return jsonError("invalid_bounds", 400, "bounds must be percentages from 0 to 100 with positive width and height.");
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return jsonError("openrouter_not_configured", 503, "Set OPENROUTER_API_KEY on the server to enable furniture detection.");
  const bounds = (input.bounds as CoordinateBounds | undefined) ?? { xmin: 0, ymin: 0, xmax: 100, ymax: 100 };

  let image: PreparedImage;
  try {
    image = await prepareImage(input.imageUrl, bounds);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not process the image.";
    const status = /12 MB|too large/i.test(message) ? 413 : /not configured|HTTPS|supported image|must return|host returned|timed out/i.test(message) ? 400 : 415;
    return jsonError("image_processing_failed", status, message);
  }

  const normalizedBounds = [bounds.xmin, bounds.ymin, bounds.xmax, bounds.ymax].map((value) => Number(value.toFixed(2)));
  const visionInstruction = `Look strictly inside the normalized bounding box percentage coordinates [${normalizedBounds.join(", ")}] of this room photo. Identify the primary interior design or decor items inside this specific sub-window zone. Detect their specific names (like 'lantern', 'rug', 'photo frame', 'couch', 'painting'). The attached image is cropped to precisely this zone. Return each item's bounding box as percentages from 0 to 100 relative to the attached crop. Return a confidence number from 0 to 1 for each item. Respond only with a JSON object of this shape: {"items":[{"label":"rug","confidence":0.92,"box":{"xmin":10,"ymin":20,"xmax":70,"ymax":80}}]}. If there are no clear items in the crop, return {"items":[]}.`;

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "HTTP-Referer": "http://localhost:3000" },
      body: JSON.stringify({
        model: MODEL,
        response_format: { type: "json_object" },
        max_completion_tokens: 1200,
        messages: [
          {
            role: "system",
            content: "You are a precise interior-design vision detector. Follow the crop restriction, name only visible furniture or decor, and return valid JSON matching the requested schema.",
          },
          {
            role: "user",
            content: [
              { type: "text", text: visionInstruction },
              { type: "image_url", image_url: { url: image.dataUrl, detail: "high" } },
            ],
          },
        ],
      }),
      signal: AbortSignal.timeout(60_000),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return jsonError(timedOut ? "openrouter_timeout" : "openrouter_unreachable", timedOut ? 504 : 502,
      timedOut ? "OpenRouter did not respond in time." : "Could not reach the OpenRouter API.");
  }

  if (providerResponse.status === 401 || providerResponse.status === 403) {
    return jsonError("openrouter_auth_failed", 503, "OpenRouter rejected the API key or the model is unavailable.");
  }
  if (providerResponse.status === 429) {
    return jsonError("openrouter_rate_limited", 503, "OpenRouter rate limit reached; retry later.");
  }
  if (!providerResponse.ok) {
    return jsonError("openrouter_request_failed", 502, `OpenRouter returned HTTP ${providerResponse.status}.`);
  }

  let completion: unknown;
  try {
    completion = await providerResponse.json();
  } catch {
    return jsonError("openrouter_invalid_response", 502, "OpenRouter returned invalid JSON.");
  }
  const content = extractOutputText(completion);
  if (!content) return jsonError("openrouter_missing_output", 502, "OpenRouter returned no detection content.");

  let modelOutput: unknown;
  try {
    modelOutput = JSON.parse(content);
  } catch {
    return jsonError("openrouter_invalid_output", 502, "OpenRouter returned malformed detection JSON.");
  }
  const items = parseVisionItems(modelOutput);
  if (!items) return jsonError("openrouter_unexpected_output", 502, "OpenRouter returned an unexpected detection format.");

  const detectedItems = items
    .filter((item) => DETECTABLE_LABELS.has(item.label.trim().toLowerCase()) && item.confidence >= MIN_CONFIDENCE)
    .map((item) => {
      const toFullImagePercent = (coordinate: number, cropStart: number, cropExtent: number, fullExtent: number) =>
        Math.max(0, Math.min(100, ((cropStart + (coordinate / 100) * cropExtent) / fullExtent) * 100));
      const label = item.label.trim().toLowerCase();
      return {
        label,
        score: item.confidence,
        boxPercent: {
          xmin: toFullImagePercent(item.box.xmin, image.crop.xmin, image.crop.xmax - image.crop.xmin, 100),
          ymin: toFullImagePercent(item.box.ymin, image.crop.ymin, image.crop.ymax - image.crop.ymin, 100),
          xmax: toFullImagePercent(item.box.xmax, image.crop.xmin, image.crop.xmax - image.crop.xmin, 100),
          ymax: toFullImagePercent(item.box.ymax, image.crop.ymin, image.crop.ymax - image.crop.ymin, 100),
        },
        products: findMatchingProducts(label),
      };
    });

  return NextResponse.json({ detectedItems });
}
