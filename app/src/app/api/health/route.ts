import { isConfigured as dbConfigured } from "@/lib/db";
import { isConfigured as imagesConfigured } from "@/lib/openrouter";

export async function GET() {
  return Response.json({
    ok: true,
    app: "annie-design",
    db: dbConfigured(),
    images: imagesConfigured(),
    model: process.env.IMAGE_MODEL ?? "default",
    time: new Date().toISOString(),
  });
}
