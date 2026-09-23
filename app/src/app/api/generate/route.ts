import { NextRequest } from "next/server";
import { analyseGeneratedRoom, generateImage, isConfigured, type DetectedHotspot } from "@/lib/openrouter";
import { KEEP_THE_ROOM, STYLES } from "@/lib/styles";

// POST multipart: photo (file), style (id). Returns { dataUrl, model, elapsedMs }.
// No free-tier accounting yet (T29) and no product labels yet (T22): this is the
// bare restyle so the deployment can be exercised end to end.
const MAX_BYTES = 10 * 1024 * 1024;

export async function POST(req: NextRequest) {
  if (!isConfigured()) {
    return Response.json({ error: "not_wired" }, { status: 501 });
  }
  const form = await req.formData();
  const photo = form.get("photo");
  const styleId = String(form.get("style") ?? "");
  const style = STYLES.find((s) => s.id === styleId);
  if (!(photo instanceof File) || !style) {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  if (photo.size > MAX_BYTES || !/^image\/(jpeg|png|webp)$/.test(photo.type)) {
    return Response.json({ error: "bad_image" }, { status: 400 });
  }
  const bytes = Buffer.from(await photo.arrayBuffer());
  const dataUrl = `data:${photo.type};base64,${bytes.toString("base64")}`;
  const prompt = `${KEEP_THE_ROOM} Style: ${style.prompt}`;

  try {
    const result = await generateImage({ imageDataUrl: dataUrl, prompt });
    let hotspots: DetectedHotspot[] = [];
    try {
      hotspots = await analyseGeneratedRoom(result.dataUrl);
    } catch (analysisError) {
      // The room itself remains useful if the optional product-matching call is unavailable.
      console.error("room analysis failed", analysisError);
    }
    return Response.json({ dataUrl: result.dataUrl, model: result.model, elapsedMs: result.elapsedMs, cost: result.cost, hotspots });
  } catch (err) {
    console.error("generate failed", err);
    const message = err instanceof Error ? err.message : "Image generation failed";
    return Response.json({ error: "generation_failed", message }, { status: 502 });
  }
}
