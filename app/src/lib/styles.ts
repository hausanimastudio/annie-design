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
  name?: string;
  /** One line the model is told. Annie edits this as much as the name. */
  prompt: string;
};

export const STYLES: Style[] = [
  {
    id: "dopamine-decor",
    name: "Timeless Dopamine Decor",
    prompt:
      "PHOTOGRAPHIC PERSPECTIVE LOCK: Shot from the exact same fixed camera position, focal length, eye-level height, and viewing angle as the input photo. Do not shift, rotate, pan, or re-frame the camera. Strictly preserve the original room's structural layout, wall placement, windows, architectural features, and floor without altering the physical shell. Classy Dopamine Decor: high-end, joyful, and artfully curated design. Focus on iconic, post-modern, and modular design aesthetics (such as Camaleonda, Togo, USM Haller, or Artemide style influences). Palette blends rich jewel tones (cobalt blue, emerald, terracotta, mustard yellow) with clean neutral architectural surfaces. Premium materials: textured boucle, velvet, polished chrome, tinted glass, and natural woods. All items must rest naturally on the floor and match the room's exact scale and function, feeling authentic, manufactured, and shoppable.",
  },
  {
    id: "indochine-vintage",
    prompt:
      "PHOTOGRAPHIC PERSPECTIVE LOCK: Shot from the exact same fixed camera position, focal length, eye-level height, and viewing angle as the input photo. Do not shift, rotate, pan, or re-frame the camera. Strictly preserve the original room's structural layout, wall placement, windows, architectural features, and floor without altering the physical shell. Indochine Vintage: heritage-rich, quaint and back-in-time, made timeless by a few clean-lined contemporary pieces. Use softly faded jade, moss, ochre, saffron or terracotta; teak, rattan, aged brass, patterned tiles, vintage ceramics, tropical foliage, mudan peonies and orange or red lanterns. Avoid generic Asian decor, themed-restaurant styling and a museum-set effect.",
  },
  {
    id: "japandi",
    prompt:
      "PHOTOGRAPHIC PERSPECTIVE LOCK: Shot from the exact same fixed camera position, focal length, eye-level height, and viewing angle as the input photo. Do not shift, rotate, pan, or re-frame the camera. Strictly preserve the original room's structural layout, wall placement, windows, architectural features, and floor without altering the physical shell. Japandi: calm, safe and timeless Japanese simplicity with Scandinavian warmth. Use warm off-white, sand, taupe, soft brown, charcoal and muted olive; natural wood, linen, cotton, paper, ceramic and restrained plants. Favour low furniture, simple shelving and breathing room. Avoid glossy finishes, busy pattern, plastic and a cold empty look.",
  },
  {
    id: "tropical-brutalism",
    prompt:
      "PHOTOGRAPHIC PERSPECTIVE LOCK: Shot from the exact same fixed camera position, focal length, eye-level height, and viewing angle as the input photo. Do not shift, rotate, pan, or re-frame the camera. Strictly preserve the original room's structural layout, wall placement, windows, architectural features, and floor without altering the physical shell. Tropical Brutalism: raw architecture softened by tropical life. Use textured concrete, breeze blocks, terracotta tile, dark timber, aged plaster, stone, woven material and deep green foliage. Favour solid wood, sculptural ceramic planters, simple built-ins and warm lighting. Avoid chrome, glossy white furniture, beach-resort cliches and a cold bunker-like result.",
  },
  {
    id: "modern-minimalism",
    prompt:
      "PHOTOGRAPHIC PERSPECTIVE LOCK: Shot from the exact same fixed camera position, focal length, eye-level height, and viewing angle as the input photo. Do not shift, rotate, pan, or re-frame the camera. Strictly preserve the original room's structural layout, wall placement, windows, architectural features, and floor without altering the physical shell. Modern Minimalism: refined, soft and quietly luxurious rather than stark. Use warm white, cream, taupe, olive, cocoa brown and walnut; linen, boucle, stone, ceramic and timber. Favour gentle curves, sculptural lighting, streamlined dark wood and a few purposeful large objects. Avoid cold grey, harsh black-and-white contrast, crowded shelves and a sterile showroom effect.",
  },
  {
    id: "tropical-bohemian",
    prompt:
      "PHOTOGRAPHIC PERSPECTIVE LOCK: Shot from the exact same fixed camera position, focal length, eye-level height, and viewing angle as the input photo. Do not shift, rotate, pan, or re-frame the camera. Strictly preserve the original room's structural layout, wall placement, windows, architectural features, and floor without altering the physical shell. Tropical Bohemian: sunlit, relaxed and Bali-inspired with a restrained Arabian or Moroccan accent layer. Use cream, sand, jute, warm timber, terracotta, burnt orange, olive and sage; rattan, cane, bamboo, linen, clay and woven fibre. Layer plants, patterned kilim or Persian-style rugs, handmade pottery, colourful pierced-metal lanterns, amber glass and block-print textiles. Avoid synthetic beach decor, matching rattan sets, excessive macrame and a themed Moroccan room.",
  },
];

export const KEEP_THE_ROOM =
  `TASK: Perform an architectural photo edit on the provided reference photo.

STRICT SPATIAL & ARCHITECTURAL LOCK (DO NOT ALTER OR MIRROR):
- ABSOLUTE ORIENTATION LOCK: Maintain exact left-to-right spatial orientation as in the original photo. Do NOT mirror, flip, or invert the scene horizontal layout under any circumstances (e.g., if a door, window, or hallway is on the right side of the photo, it MUST stay on the right side).
- Keep 100% of the structural layout: wall positions, ceiling heights, doors, window placements, floor boundaries, and camera angle/perspective.
- Do NOT construct new walls, alter window shapes, or move structural doors.

CREATIVE INTERIOR REDESIGN (BE BOLD & CREATIVE):
- Fully reimagine all interior decor, loose furniture, light fixtures, rugs, wall finishes/paints, textiles, and plants according to the selected style.
- For styles like Tropical Bohemian: Curate layered, high-end design elements (e.g., woven rattan pendant lights, lush indoor palm flora, textured jute or patterned kilim rugs, warm terracottas and olive tones, sculptural low-profile seating, and artful wall hangings).
- Ensure the new furniture and decor feel rich, realistic, curated, and fully realized within the preserved room framework.`;
