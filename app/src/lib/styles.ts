// The signed-off MVP style set. Display names live in the locale message files;
// this module contains only the model-facing definitions.
export type StyleId =
  | "dopamine-decor"
  | "indochine-vintage"
  | "japandi"
  | "tropical-brutalism"
  | "modern-minimalism"
  | "tropical-bohemian";

export type Style = {
  id: StyleId;
  /** One line the model is told. Annie edits this as much as the name. */
  prompt: string;
};

export const STYLES: Style[] = [
  {
    id: "dopamine-decor",
    prompt:
      "Dopamine Decor: lively, vibrant, eccentric, joyful and personally empowering. Use bright saturated orange, chartreuse, cobalt, pink and red; sculptural furniture, wavy forms, cute playful accents, bold plants and colour blocking. Make it curated rather than cluttered. Avoid basic, boring, generic or blunt furniture and generic hotel neutrals.",
  },
  {
    id: "indochine-vintage",
    prompt:
      "Indochine Vintage: heritage-rich, quaint and back-in-time, made timeless by a few clean-lined contemporary pieces. Use softly faded jade, moss, ochre, saffron or terracotta; teak, rattan, aged brass, patterned tiles, vintage ceramics, tropical foliage, mudan peonies and orange or red lanterns. Avoid generic Asian decor, themed-restaurant styling and a museum-set effect.",
  },
  {
    id: "japandi",
    prompt:
      "Japandi: calm, safe and timeless Japanese simplicity with Scandinavian warmth. Use warm off-white, sand, taupe, soft brown, charcoal and muted olive; natural wood, linen, cotton, paper, ceramic and restrained plants. Favour low furniture, simple shelving and breathing room. Avoid glossy finishes, busy pattern, plastic and a cold empty look.",
  },
  {
    id: "tropical-brutalism",
    prompt:
      "Tropical Brutalism: raw architecture softened by tropical life. Use textured concrete, breeze blocks, terracotta tile, dark timber, aged plaster, stone, woven material and deep green foliage. Favour solid wood, sculptural ceramic planters, simple built-ins and warm lighting. Avoid chrome, glossy white furniture, beach-resort cliches and a cold bunker-like result.",
  },
  {
    id: "modern-minimalism",
    prompt:
      "Modern Minimalism: refined, soft and quietly luxurious rather than stark. Use warm white, cream, taupe, olive, cocoa brown and walnut; linen, boucle, stone, ceramic and timber. Favour gentle curves, sculptural lighting, streamlined dark wood and a few purposeful large objects. Avoid cold grey, harsh black-and-white contrast, crowded shelves and a sterile showroom effect.",
  },
  {
    id: "tropical-bohemian",
    prompt:
      "Tropical Bohemian: sunlit, relaxed and Bali-inspired with a restrained Arabian or Moroccan accent layer. Use cream, sand, jute, warm timber, terracotta, burnt orange, olive and sage; rattan, cane, bamboo, linen, clay and woven fibre. Layer plants, patterned kilim or Persian-style rugs, handmade pottery, colourful pierced-metal lanterns, amber glass and block-print textiles. Avoid synthetic beach decor, matching rattan sets, excessive macrame and a themed Moroccan room.",
  },
];

export const KEEP_THE_ROOM =
  "Keep the room exactly as photographed: same walls, windows, doors, floor, ceiling, camera angle and furniture positions. Change only textiles, loose furniture, lamps, decor and styling. Realistic photograph, not a render. Nothing expensive; everything must look buyable at a Thai home store.";
