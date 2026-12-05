import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import sharp from "sharp";

interface SearchProduct {
  title: string;
  price: string;
  imageUrl: string;
  shopLink: string;
  vendor: string;
}

interface CacheEntry {
  results: DetectedItemResult[];
  timestamp: number;
}

const searchCache = new Map<string, CacheEntry>();
const MAX_CACHE_ENTRIES = 300;
const CACHE_TTL_MS = 2 * 60 * 60 * 1000;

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
interface CoordinateBounds {
  xmin: number;
  ymin: number;
  xmax: number;
  ymax: number;
}

interface VisionItem {
  label: string;
  confidence: number;
  box: CoordinateBounds;
}

interface DetectedItemResult {
  label: string;
  score: number;
  boxPercent: CoordinateBounds;
  products: SearchProduct[];
}

interface PreparedImage {
  dataUrl: string;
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
    crop: {
      xmin: (left / width) * 100,
      ymin: (top / height) * 100,
      xmax: (right / width) * 100,
      ymax: (bottom / height) * 100,
    },
  };
}

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function normalizeSerpProducts(value: unknown, limit: number): SearchProduct[] {
  if (!Array.isArray(value)) return [];
  const products: SearchProduct[] = [];
  const seen = new Set<string>();

  for (const result of value) {
    const item = record(result);
    if (!item) continue;
    const title = typeof item.title === "string" ? item.title.trim() : "";
    const shopLink = typeof item.link === "string" ? item.link.trim() : "";
    const imageUrl = typeof item.thumbnail === "string" ? item.thumbnail.trim() : "";
    if (!title || !shopLink) continue;

    const identity = shopLink || title;
    if (seen.has(identity)) continue;
    seen.add(identity);

    const rawPrice = item.price;
    const priceRecord = record(rawPrice);
    const price = typeof rawPrice === "string"
      ? rawPrice
      : typeof priceRecord?.value === "string"
        ? priceRecord.value
        : typeof priceRecord?.extracted_value === "number"
          ? String(priceRecord.extracted_value)
          : "See store for price";
    const vendor = typeof item.source === "string" && item.source.trim()
      ? item.source.trim()
      : (() => {
          try {
            return new URL(shopLink).hostname.replace(/^www\./, "");
          } catch {
            return "Store";
          }
        })();

    products.push({ title, price, imageUrl, shopLink, vendor });
    if (products.length >= limit) break;
  }

  return products;
}

async function serpApiJson(url: URL, init?: RequestInit): Promise<Record<string, unknown>> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal });
    if (!response.ok) throw new Error(`SerpAPI returned HTTP ${response.status}.`);
    const data = record(await response.json());
    if (!data) throw new Error("SerpAPI returned an invalid response.");
    if (typeof data.error === "string") throw new Error(data.error);
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

async function cropDetectedObject(dataUrl: string, bounds: CoordinateBounds): Promise<Buffer> {
  const match = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+={0,2})$/i.exec(dataUrl);
  if (!match) throw new Error("Could not read the prepared crop image.");
  const imageBuffer = Buffer.from(match[1], "base64");
  const metadata = await sharp(imageBuffer, { limitInputPixels: MAX_PIXELS }).metadata();
  if (!metadata.width || !metadata.height) throw new Error("Prepared crop has no image dimensions.");

  const left = Math.min(metadata.width - 1, Math.floor((bounds.xmin / 100) * metadata.width));
  const top = Math.min(metadata.height - 1, Math.floor((bounds.ymin / 100) * metadata.height));
  const right = Math.max(left + 1, Math.min(metadata.width, Math.ceil((bounds.xmax / 100) * metadata.width)));
  const bottom = Math.max(top + 1, Math.min(metadata.height, Math.ceil((bounds.ymax / 100) * metadata.height)));

  return sharp(imageBuffer, { limitInputPixels: MAX_PIXELS })
    .extract({ left, top, width: right - left, height: bottom - top })
    .resize({ width: 800, height: 800, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 88 })
    .toBuffer();
}

async function uploadCrop(cropBuffer: Buffer, apiKey: string): Promise<string> {
  const formData = new FormData();
  const imageBytes = Uint8Array.from(cropBuffer);
  formData.append("image", new Blob([imageBytes.buffer as ArrayBuffer], { type: "image/jpeg" }), "crop.jpg");

  const uploadUrl = new URL("https://serpapi.com/image");
  uploadUrl.searchParams.set("api_key", apiKey);
  const data = await serpApiJson(uploadUrl, { method: "POST", body: formData });
  if (typeof data.image_id !== "string" || !data.image_id) throw new Error("SerpAPI image upload did not return an image_id.");
  return data.image_id;
}

type SerpApiEngine = "google_lens" | "google_shopping";
type SearchRegion = "nl" | "th" | "us" | "gb" | "de" | "fr" | "au" | "ca" | "jp" | "sg";

const ENABLE_THAI_SEARCH = false;
const ENABLE_NL_SEARCH = true;

const REGION_SEARCH_PARAMS: Record<SearchRegion, Record<SerpApiEngine, Record<string, string>>> = {
  nl: {
    google_lens: { country: "nl" },
    google_shopping: {
      google_domain: "google.nl",
      gl: "nl",
      location: "Netherlands",
      hl: "en",
    },
  },
  th: {
    google_lens: { country: "th" },
    google_shopping: {
      google_domain: "google.co.th",
      gl: "th",
      location: "Thailand",
      hl: "th",
    },
  },
  us: {
    google_lens: { country: "us", google_domain: "google.com", gl: "us" },
    google_shopping: { country: "us", google_domain: "google.com", gl: "us" },
  },
  gb: {
    google_lens: { country: "gb" },
    google_shopping: { google_domain: "google.co.uk", gl: "gb", location: "United Kingdom", hl: "en" },
  },
  de: {
    google_lens: { country: "de" },
    google_shopping: { google_domain: "google.de", gl: "de", location: "Germany", hl: "de" },
  },
  fr: {
    google_lens: { country: "fr" },
    google_shopping: { google_domain: "google.fr", gl: "fr", location: "France", hl: "fr" },
  },
  au: {
    google_lens: { country: "au" },
    google_shopping: { google_domain: "google.com.au", gl: "au", location: "Australia", hl: "en" },
  },
  ca: {
    google_lens: { country: "ca" },
    google_shopping: { google_domain: "google.ca", gl: "ca", location: "Canada", hl: "en" },
  },
  jp: {
    google_lens: { country: "jp" },
    google_shopping: { google_domain: "google.co.jp", gl: "jp", location: "Japan", hl: "ja" },
  },
  sg: {
    google_lens: { country: "sg" },
    google_shopping: { google_domain: "google.com.sg", gl: "sg", location: "Singapore", hl: "en" },
  },
};

function activeSearchRegion(): SearchRegion {
  if (ENABLE_NL_SEARCH) return "nl";
  if (ENABLE_THAI_SEARCH) return "th";
  return "us";
}

function resolveSearchRegion(request: Request): SearchRegion {
  const configuredDefault = activeSearchRegion();
  const fallbackRegion = configuredDefault === "th" ? "nl" : configuredDefault;
  const countryCode = request.headers.get("x-vercel-ip-country")?.trim().toUpperCase();

  if (!countryCode || !/^[A-Z]{2}$/.test(countryCode) || countryCode === "TH") return fallbackRegion;

  const region = countryCode.toLowerCase() as SearchRegion;
  return Object.prototype.hasOwnProperty.call(REGION_SEARCH_PARAMS, region) ? region : fallbackRegion;
}

async function querySerpApi(
  engine: SerpApiEngine,
  query: string,
  apiKey: string,
  region: SearchRegion,
  imageId?: string,
): Promise<Record<string, unknown>> {
  const searchUrl = new URL("https://serpapi.com/search");
  searchUrl.searchParams.set("engine", engine);
  searchUrl.searchParams.set("q", query);
  searchUrl.searchParams.set("api_key", apiKey);
  if (imageId) searchUrl.searchParams.set("image_id", imageId);

  const regionParams = REGION_SEARCH_PARAMS[region][engine];
  for (const [key, value] of Object.entries(regionParams)) {
    searchUrl.searchParams.set(key, value);
  }

  return serpApiJson(searchUrl);
}

async function searchDetectedItem(
  dataUrl: string,
  item: VisionItem,
  apiKey: string | undefined,
  region: SearchRegion,
): Promise<SearchProduct[]> {
  const label = item.label.toLowerCase().trim();
  const cropBuffer = await cropDetectedObject(dataUrl, item.box);
  let lensProducts: SearchProduct[] = [];

  if (apiKey) {
    try {
      const imageId = await uploadCrop(cropBuffer, apiKey);
      const lensData = await querySerpApi("google_lens", label, apiKey, region, imageId);
      lensProducts = [
        ...normalizeSerpProducts(lensData.product_results, 4),
        ...normalizeSerpProducts(lensData.visual_matches, 4),
      ].filter((product, index, products) =>
        products.findIndex((candidate) => candidate.shopLink === product.shopLink) === index,
      ).slice(0, 4);
    } catch (error) {
      console.error(`[Lens Search] Failed for ${label}:`, error instanceof Error ? error.message : error);
    }
  }

  if (lensProducts.length > 0) return lensProducts;

  let shoppingProducts: SearchProduct[] = [];
  if (apiKey) {
    try {
      const shoppingData = await querySerpApi("google_shopping", label, apiKey, region);
      shoppingProducts = normalizeSerpProducts(shoppingData.shopping_results, 3);
    } catch (error) {
      console.error(`[Shopping Fallback] Failed for ${label}:`, error instanceof Error ? error.message : error);
    }
  }

  return shoppingProducts;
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

  const requestBounds = (input.bounds as CoordinateBounds | undefined) ?? { xmin: 0, ymin: 0, xmax: 100, ymax: 100 };
  const bounds: CoordinateBounds = {
    xmin: Math.round(requestBounds.xmin),
    ymin: Math.round(requestBounds.ymin),
    xmax: Math.round(requestBounds.xmax),
    ymax: Math.round(requestBounds.ymax),
  };
  if (!validBounds(bounds)) {
    return jsonError("invalid_bounds", 400, "bounds must span at least one whole percentage point after snapping.");
  }
  const { xmin, ymin, xmax, ymax } = bounds;
  const imageIdentifierInput = [input.imageId, input.imageUrl, input.image].find(
    (value): value is string => typeof value === "string" && value.trim().length > 0,
  );
  const imageIdentifier = imageIdentifierInput
    ? createHash("sha256").update(imageIdentifierInput.trim()).digest("hex")
    : "default";
  const searchRegion = resolveSearchRegion(request);
  const cacheKey = `lens_${imageIdentifier}_${xmin}_${ymin}_${xmax}_${ymax}_${searchRegion.toUpperCase()}`;

  if (searchCache.has(cacheKey)) {
    const entry = searchCache.get(cacheKey);
    if (entry && Date.now() - entry.timestamp < CACHE_TTL_MS) {
      return NextResponse.json({ detectedItems: entry.results });
    }
    searchCache.delete(cacheKey);
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return jsonError("openrouter_not_configured", 503, "Set OPENROUTER_API_KEY on the server to enable furniture detection.");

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

  const serpApiKey = process.env.SERPAPI_API_KEY;
  const searchableItems = items.filter(
    (item) => DETECTABLE_LABELS.has(item.label.trim().toLowerCase()) && item.confidence >= MIN_CONFIDENCE,
  );
  if (!serpApiKey && searchableItems.length > 0) {
    console.error("[Detect Search] SERPAPI_API_KEY is not configured.");
  }
  const detectedItems = await Promise.all(searchableItems.map(async (item) => {
      const toFullImagePercent = (coordinate: number, cropStart: number, cropExtent: number, fullExtent: number) =>
        Math.max(0, Math.min(100, ((cropStart + (coordinate / 100) * cropExtent) / fullExtent) * 100));
      const label = item.label.trim().toLowerCase();
      const boxPercent = {
        xmin: toFullImagePercent(item.box.xmin, image.crop.xmin, image.crop.xmax - image.crop.xmin, 100),
        ymin: toFullImagePercent(item.box.ymin, image.crop.ymin, image.crop.ymax - image.crop.ymin, 100),
        xmax: toFullImagePercent(item.box.xmax, image.crop.xmin, image.crop.xmax - image.crop.xmin, 100),
        ymax: toFullImagePercent(item.box.ymax, image.crop.ymin, image.crop.ymax - image.crop.ymin, 100),
      };
      const detectedItem = {
        label,
        score: item.confidence,
        boxPercent,
      };
      const products = await searchDetectedItem(image.dataUrl, item, serpApiKey, searchRegion).catch((error) => {
        console.error(`[Detect Search] Could not search for ${label}:`, error instanceof Error ? error.message : error);
        return [];
      });

      return {
        ...detectedItem,
        products,
      };
    }));

  if (searchCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = searchCache.keys().next().value;
    if (oldestKey) searchCache.delete(oldestKey);
  }
  searchCache.set(cacheKey, { results: detectedItems, timestamp: Date.now() });

  return NextResponse.json({ detectedItems });
}
