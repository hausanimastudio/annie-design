import type { StyleId } from "@/lib/styles";

export type DemoHotspot = {
  category: "curtain" | "chair" | "rug" | "storage";
  material: "woven" | "patterned" | "high-pile" | "green-high-pile" | "smooth" | "other";
  x: number;
  y: number;
};

export type DemoPlaceholder = {
  imageUrl: string;
  hotspots: DemoHotspot[];
};

const sharedRoom: DemoPlaceholder = {
  imageUrl: "/demo/indochine-living-room.png",
  hotspots: [
    { category: "curtain", material: "patterned", x: 10, y: 35 },
    { category: "chair", material: "woven", x: 42, y: 64 },
    { category: "rug", material: "patterned", x: 68, y: 77 },
    { category: "storage", material: "smooth", x: 24, y: 50 },
  ],
};

// Development-only output registry. Each style has a stable entry so no API
// call is made when a person tests the flow. At present all entries reuse the
// one approved local after-image already in the repository. Replace an entry's
// imageUrl and hotspots with a future approved saved image when available.
export const DEMO_PLACEHOLDERS: Record<StyleId, DemoPlaceholder> = {
  "dopamine-decor": sharedRoom,
  "indochine-vintage": sharedRoom,
  japandi: sharedRoom,
  "tropical-brutalism": sharedRoom,
  "modern-minimalism": sharedRoom,
  "tropical-bohemian": sharedRoom,
};
