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
