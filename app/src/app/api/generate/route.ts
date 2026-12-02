import { NextRequest } from "next/server";
import { DEMO_PLACEHOLDERS } from "@/lib/demo-placeholders";
import { analyseGeneratedRoom, generateImage, isConfigured, type DetectedHotspot } from "@/lib/openrouter";
import { placeholderEnabled } from "@/lib/placeholder-mode";
import { KEEP_THE_ROOM, STYLES } from "@/lib/styles";

// Development mode deliberately never calls an image or vision API. The
// uploaded photo remains in the browser as the before image; this endpoint
// returns a saved local after image for the selected style at zero cost.
const MAX_BYTES = 10 * 1024 * 1024;
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const photo = form.get("photo");
  const styleId = String(form.get("style") ?? "");
  const style = STYLES.find((s) => s.id === styleId);
  const requestedPrimaryColor = String(form.get("primaryColor") ?? form.get("themeColor") ?? "#B5612F").trim();
  const requestedAccentColor = String(form.get("accentColor") ?? "#E9C46A").trim();
  if (!/^#[0-9A-Fa-f]{6}$/.test(requestedPrimaryColor) || !/^#[0-9A-Fa-f]{6}$/.test(requestedAccentColor)) {
    return Response.json({ error: "bad_theme_color" }, { status: 400 });
  }
  const primaryColor = requestedPrimaryColor.toUpperCase();
  const accentColor = requestedAccentColor.toUpperCase();
  if (!(photo instanceof File) || !style) {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  if (photo.size > MAX_BYTES || !/^image\/(jpeg|png|webp)$/.test(photo.type)) {
    return Response.json({ error: "bad_image" }, { status: 400 });
  }
  if (placeholderEnabled(process.env.USE_PLACEHOLDER)) {
    const placeholder = DEMO_PLACEHOLDERS[style.id];
    return Response.json({
      dataUrl: placeholder.imageUrl,
      hotspots: placeholder.hotspots,
      model: "local-demo-placeholder",
      elapsedMs: 0,
      cost: 0,
      demo: true,
    });
  }

  if (!isConfigured()) {
    return Response.json({ error: "not_wired" }, { status: 501 });
  }
  const bytes = Buffer.from(await photo.arrayBuffer());
  const dataUrl = `data:${photo.type};base64,${bytes.toString("base64")}`;
  const prompt = `${KEEP_THE_ROOM} Style: ${style.prompt} Color direction: Primary color ${primaryColor} should be the dominant color on major surfaces and large furnishings, including wall finishes where allowed without changing the room's structure. Accent color ${accentColor} should appear on smaller decor, textiles, and details. Keep both selected colors clearly visible and balanced with the chosen style.`;

  try {
    const result = await generateImage({ imageDataUrl: dataUrl, prompt });
    let hotspots: DetectedHotspot[] = [];
    try {
      hotspots = await analyseGeneratedRoom(result.dataUrl);
    } catch (analysisError) {
      console.error("room analysis failed", analysisError);
    }
    return Response.json({ dataUrl: result.dataUrl, model: result.model, elapsedMs: result.elapsedMs, cost: result.cost, hotspots, demo: false });
  } catch (err) {
    console.error("generate failed", err);
    const message = err instanceof Error ? err.message : "Image generation failed";
    return Response.json({ error: "generation_failed", message }, { status: 502 });
  }
}
