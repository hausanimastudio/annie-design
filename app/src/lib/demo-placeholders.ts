import type { StyleId } from "@/lib/styles";

export type DemoHotspot = {
  category: "curtain" | "chair" | "rug" | "storage";
  material: "woven" | "patterned" | "high-pile" | "green-high-pile" | "smooth" | "other";
  x: number;
  y: number;
};

export type CuratedProduct = {
  name: string;
  detail: string;
  price: string;
  reason: string;
  vendor: string;
  href: string;
};

export type CuratedRecommendation = DemoHotspot & {
  objectLabel: string;
  products: CuratedProduct[];
};

export type DemoPlaceholder = {
  imageUrl: string;
  recommendations: CuratedRecommendation[];
};

const greenCurtain: CuratedProduct = { name: "MALINE UV green eyelet curtain", detail: "HOME LIVING STYLE MALINE UV · 140 × 160 cm", price: "฿699", reason: "A saturated green window layer makes the room feel more intentional and layered.", vendor: "HomePro", href: "https://www.homepro.co.th/p/1262290" };
const creamCurtain: CuratedProduct = { name: "CURVE UV cream eyelet curtain", detail: "HOME LIVING STYLE CURVE UV · 140 × 220 cm", price: "฿499", reason: "A warm neutral textile filters light without adding visual noise.", vendor: "HomePro", href: "https://www.homepro.co.th/p/1306643" };
const rattanChair: CuratedProduct = { name: "SPRING CHOCO woven rattan chair", detail: "SPRING CHOCO · woven PE rattan chair", price: "฿699", reason: "The sculptural woven silhouette adds personality without replacing the whole dining set.", vendor: "HomePro", href: "https://www.homepro.co.th/p/1112338" };
const wovenChair: CuratedProduct = { name: "DECOS SC037 woven chair", detail: "DECOS SC037 · woven-rattan steel chair", price: "฿499", reason: "Its dark brown frame and woven texture suit a collected, timber-rich room.", vendor: "DoHome", href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676" };
const graphicRug: CuratedProduct = { name: "IKEA PS 2026 graphic rug", detail: "IKEA PS 2026 · 170 × 240 cm", price: "฿7,990", reason: "The graphic pattern brings colour and energy down to the floor.", vendor: "IKEA", href: "https://www.ikea.com/th/en/p/ikea-ps-2026-rug-low-pile-off-white-red-30619401/" };
const juteRug: CuratedProduct = { name: "LOHALS natural jute rug", detail: "IKEA LOHALS · 133 × 195 cm", price: "฿2,990", reason: "Its visible natural fibre gives a warm, grounded texture without competing with pattern.", vendor: "IKEA", href: "https://www.ikea.com/th/en/p/lohals-rug-flatwoven-natural-50511287/" };
const highPileRug: CuratedProduct = { name: "ÄRENDE off-white high-pile rug", detail: "IKEA ÄRENDE · 200 × 300 cm", price: "฿2,990", reason: "The low-contrast softness adds warmth while keeping the floor calm.", vendor: "IKEA", href: "https://www.ikea.com/th/en/p/aerende-rug-high-pile-off-white-50628782/" };
const sideboard: CuratedProduct = { name: "MIYAZAKI walnut sideboard", detail: "INDEX LIVING MALL MIYAZAKI · 160 × 45 × 80 cm", price: "฿17,990", reason: "A low warm-timber storage piece gives the room a more considered focal point.", vendor: "Index Living Mall", href: "https://www.indexlivingmall.com/120027949" };
const storage: CuratedProduct = { name: "Warm timber storage cabinet", detail: "HomePro storage collection", price: "Check retailer price", reason: "A compact storage option for grounding a bare wall without renovation.", vendor: "HomePro", href: "https://www.homepro.co.th/p/1257781" };

function room(recommendations: CuratedRecommendation[]): DemoPlaceholder {
  return { imageUrl: "/demo/indochine-living-room.png", recommendations };
}

// The visual file is temporarily shared during zero-cost development, but each
// style owns its object labels, ranked products and hotspot positions. When a
// new approved static output is added, replace its imageUrl and coordinates.
export const DEMO_PLACEHOLDERS: Record<StyleId, DemoPlaceholder> = {
  "dopamine-decor": room([
    { category: "curtain", material: "patterned", x: 10, y: 35, objectLabel: "Vivid window layer", products: [greenCurtain, creamCurtain] },
    { category: "chair", material: "woven", x: 42, y: 64, objectLabel: "Playful sculptural seating", products: [rattanChair, wovenChair] },
    { category: "rug", material: "patterned", x: 68, y: 77, objectLabel: "Graphic floor accent", products: [graphicRug, juteRug] },
    { category: "storage", material: "smooth", x: 24, y: 50, objectLabel: "Colour-ready storage", products: [sideboard, storage] },
  ]),
  "indochine-vintage": room([
    { category: "curtain", material: "patterned", x: 10, y: 35, objectLabel: "Heritage-toned curtain", products: [greenCurtain, creamCurtain] },
    { category: "chair", material: "woven", x: 42, y: 64, objectLabel: "Dark woven dining chair", products: [wovenChair, rattanChair] },
    { category: "rug", material: "woven", x: 68, y: 77, objectLabel: "Natural-fibre dining rug", products: [juteRug, graphicRug] },
    { category: "storage", material: "smooth", x: 24, y: 50, objectLabel: "Warm vintage-style cabinet", products: [storage, sideboard] },
  ]),
  japandi: room([
    { category: "curtain", material: "smooth", x: 10, y: 35, objectLabel: "Quiet light-filtering curtain", products: [creamCurtain, greenCurtain] },
    { category: "chair", material: "woven", x: 42, y: 64, objectLabel: "Restrained natural-fibre chair", products: [wovenChair, rattanChair] },
    { category: "rug", material: "high-pile", x: 68, y: 77, objectLabel: "Soft neutral floor layer", products: [highPileRug, juteRug] },
    { category: "storage", material: "smooth", x: 24, y: 50, objectLabel: "Low warm-timber storage", products: [sideboard, storage] },
  ]),
  "tropical-brutalism": room([
    { category: "curtain", material: "woven", x: 10, y: 35, objectLabel: "Textured architectural window layer", products: [creamCurtain, greenCurtain] },
    { category: "chair", material: "woven", x: 42, y: 64, objectLabel: "Weighty woven seating", products: [wovenChair, rattanChair] },
    { category: "rug", material: "woven", x: 68, y: 77, objectLabel: "Earthy natural-fibre rug", products: [juteRug, highPileRug] },
    { category: "storage", material: "smooth", x: 24, y: 50, objectLabel: "Grounded timber storage", products: [sideboard, storage] },
  ]),
  "modern-minimalism": room([
    { category: "curtain", material: "smooth", x: 10, y: 35, objectLabel: "Soft neutral curtain", products: [creamCurtain, greenCurtain] },
    { category: "chair", material: "woven", x: 42, y: 64, objectLabel: "Warm, simple dining chair", products: [wovenChair, rattanChair] },
    { category: "rug", material: "high-pile", x: 68, y: 77, objectLabel: "Low-contrast high-pile rug", products: [highPileRug, juteRug] },
    { category: "storage", material: "smooth", x: 24, y: 50, objectLabel: "Refined walnut sideboard", products: [sideboard, storage] },
  ]),
  "tropical-bohemian": room([
    { category: "curtain", material: "patterned", x: 10, y: 35, objectLabel: "Layered relaxed curtain", products: [creamCurtain, greenCurtain] },
    { category: "chair", material: "woven", x: 42, y: 64, objectLabel: "Bali-style woven chair", products: [rattanChair, wovenChair] },
    { category: "rug", material: "patterned", x: 68, y: 77, objectLabel: "Warm patterned rug", products: [graphicRug, juteRug] },
    { category: "storage", material: "smooth", x: 24, y: 50, objectLabel: "Collected warm-timber storage", products: [sideboard, storage] },
  ]),
};
