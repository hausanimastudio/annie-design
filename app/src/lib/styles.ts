// The style set. PLACEHOLDER until Annie names the five or six styles (Q13, T5).
// Each style is a prompt fragment plus a name in both languages. Reference images
// live in pilot/reference-style/ once she confirms they may be committed.
export type Style = {
  id: string;
  name: { en: string; th: string };
  /** One line the model is told. Annie edits this as much as the name. */
  prompt: string;
};

export const STYLES: Style[] = [
  {
    id: "indochine",
    name: { en: "Indochine vintage", th: "อินโดจีนวินเทจ" },
    prompt:
      "Indochine vintage: dark teak, rattan, plain white or cream linen, brass or ceramic lamps, one deep green or indigo accent, patterned tiles allowed, no printed fabrics.",
  },
  {
    id: "modern-thai",
    name: { en: "Modern Thai", th: "ไทยโมเดิร์น" },
    prompt:
      "Modern Thai: pale wood, white walls, woven textures, warm light, a single local craft object, uncluttered surfaces.",
  },
  {
    id: "quiet",
    name: { en: "Quiet", th: "เรียบนิ่ง" },
    prompt:
      "Quiet: near-monochrome, one natural material, no pattern, soft diffused light, everything decorative removed except one plant.",
  },
];

export const KEEP_THE_ROOM =
  "Keep the room exactly as photographed: same walls, windows, doors, floor, ceiling, camera angle and furniture positions. Change only textiles, loose furniture, lamps, decor and styling. Realistic photograph, not a render. Nothing expensive; everything must look buyable at a Thai home store.";
