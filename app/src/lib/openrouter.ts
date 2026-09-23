// OpenRouter image generation. Mirrors the payload the 2026-09-09 Seedream trial used
// (pipeline/output/big-blue-house/chat-trial/run_seedream_ab.py), so results are comparable.
// The model is an env var so the D26 fan-out (Seedream 5.0 Pro vs OpenAI image 2.5) is a
// config change, not a code change.

const ENDPOINT = "https://openrouter.ai/api/v1/images";
// Use a currently listed image-to-image model when IMAGE_MODEL is not set.
// Keeping this in one place means a later model comparison is an environment
// change rather than an accidental broken fallback for local users.
export const DEFAULT_MODEL = "bytedance-seed/seedream-4.5";

export type GenerateInput = {
  imageDataUrl: string; // data:image/jpeg;base64,...
  prompt: string;
  model?: string;
  aspectRatio?: string; // "4:3"
};

export type GenerateResult = {
  dataUrl: string; // data:<mime>;base64,...
  model: string;
  elapsedMs: number;
  cost?: number;
};

export type DetectedHotspot = {
  category: "curtain" | "chair" | "rug" | "storage";
  material: "woven" | "patterned" | "high-pile" | "green-high-pile" | "smooth" | "other";
  x: number;
  y: number;
};

export function isConfigured(): boolean {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

export async function generateImage(input: GenerateInput): Promise<GenerateResult> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("OPENROUTER_API_KEY is not set");
  const model = input.model ?? process.env.IMAGE_MODEL ?? DEFAULT_MODEL;
  const started = Date.now();

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.APP_URL ?? "https://annie-design.vercel.app",
      "X-Title": "Annie Design",
    },
    body: JSON.stringify({
      model,
      prompt: input.prompt,
      n: 1,
      // Seedream 4.5 needs at least 3,686,400 output pixels for this route.
      resolution: "2K",
      aspect_ratio: input.aspectRatio ?? "4:3",
      input_references: [{ type: "image_url", image_url: { url: input.imageDataUrl } }],
    }),
    signal: AbortSignal.timeout(180_000),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`OpenRouter HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  const json = (await res.json()) as {
    data?: { b64_json?: string; media_type?: string }[];
    usage?: { cost?: number };
  };
  const item = json.data?.[0];
  if (!item?.b64_json) throw new Error("OpenRouter returned no image");
  const mime = item.media_type ?? "image/png";
  return {
    dataUrl: `data:${mime};base64,${item.b64_json}`,
    model,
    elapsedMs: Date.now() - started,
    cost: json.usage?.cost,
  };
}

/** Analyses the generated (not uploaded) room so markers follow objects in this exact image. */
export async function analyseGeneratedRoom(imageDataUrl: string): Promise<DetectedHotspot[]> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("OPENROUTER_API_KEY is not set");
  const model = process.env.VISION_MODEL ?? "google/gemini-2.5-flash-lite";
  const schema = {
    name: "room_hotspots",
    strict: true,
    schema: {
      type: "object",
      additionalProperties: false,
      required: ["hotspots"],
      properties: {
        hotspots: {
          type: "array",
          minItems: 1,
          maxItems: 4,
          items: {
            type: "object",
            additionalProperties: false,
            required: ["category", "material", "x", "y"],
            properties: {
              category: { type: "string", enum: ["curtain", "chair", "rug", "storage"] },
              material: { type: "string", enum: ["woven", "patterned", "high-pile", "green-high-pile", "smooth", "other"] },
              x: { type: "number", minimum: 5, maximum: 95 },
              y: { type: "number", minimum: 5, maximum: 95 },
            },
          },
        },
      },
    },
  };
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.APP_URL ?? "https://annie-design.vercel.app",
      "X-Title": "Annie Design",
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      max_tokens: 500,
      messages: [{
        role: "user",
        content: [
          { type: "text", text: "Inspect this generated interior image. Return up to four clearly visible, purchasable items: curtain, chair, rug, or storage. Use each category at most once. Give an x/y marker position that visibly lands on that exact object, never on a different object, empty floor, or wall. For a rug, choose an unobstructed visible section of the rug, away from chairs, fans, feet and furniture. For storage, place the marker on the cabinet body, not an object displayed on it. For a rug, label material green-high-pile when it is substantially green and deep/soft pile; otherwise label woven, patterned, high-pile, smooth, or other. Do not invent objects." },
          { type: "image_url", image_url: { url: imageDataUrl } },
        ],
      }],
      response_format: { type: "json_schema", json_schema: schema },
    }),
    signal: AbortSignal.timeout(90_000),
  });
  if (!res.ok) throw new Error(`OpenRouter vision HTTP ${res.status}`);
  const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const content = json.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenRouter vision returned no analysis");
  const parsed = JSON.parse(content) as { hotspots?: DetectedHotspot[] };
  // A shopper should never see the same catalogue card twice. The model is asked
  // for distinct categories, but enforce that promise here too in case it returns
  // two chairs (or two rugs) in an otherwise useful analysis.
  const seenCategories = new Set<DetectedHotspot["category"]>();
  return (parsed.hotspots ?? []).filter((spot) => {
    if (!Number.isFinite(spot.x) || !Number.isFinite(spot.y) || seenCategories.has(spot.category)) return false;
    seenCategories.add(spot.category);
    return true;
  });
}
