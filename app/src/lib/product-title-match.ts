const CATEGORY_TERMS: Array<{ labels: string[]; terms: string[] }> = [
  { labels: ["sofa", "couch", "love seat", "sectional sofa"], terms: ["sofa", "couch", "โซฟา", "ชุดรับแขก"] },
  { labels: ["armchair", "chair", "accent chair", "lounge chair"], terms: ["chair", "armchair", "เก้าอี้", "อาร์มแชร์"] },
  { labels: ["bench"], terms: ["bench", "ม้านั่ง"] },
  { labels: ["stool"], terms: ["stool", "เก้าอี้สตูล", "สตูล"] },
  { labels: ["ottoman", "pouf", "pouf stool"], terms: ["ottoman", "pouf", "footstool", "floor cushion", "seat cushion", "bean bag", "สตูล", "เก้าอี้สตูล", "ที่วางเท้า", "เบาะนั่ง", "เบาะรองนั่ง", "เบาะรองพื้น"] },
  { labels: ["daybed"], terms: ["daybed", "เตียงนอนเล่น"] },
  { labels: ["chaise lounge"], terms: ["chaise", "เก้าอี้เอนนอน"] },
  { labels: ["dining table"], terms: ["dining table", "โต๊ะอาหาร"] },
  { labels: ["coffee table"], terms: ["coffee table", "โต๊ะกลาง", "โต๊ะกาแฟ"] },
  { labels: ["side table", "end table"], terms: ["side table", "end table", "โต๊ะข้าง", "โต๊ะข้างเตียง"] },
  { labels: ["console table"], terms: ["console table", "โต๊ะคอนโซล"] },
  { labels: ["nightstand"], terms: ["nightstand", "bedside table", "โต๊ะข้างเตียง"] },
  { labels: ["desk"], terms: ["desk", "โต๊ะทำงาน"] },
  { labels: ["table"], terms: ["table", "โต๊ะ"] },
  { labels: ["credenza", "buffet", "sideboard", "sideboard cabinet"], terms: ["sideboard", "credenza", "buffet", "ตู้ไซด์บอร์ด", "ตู้เก็บของ"] },
  { labels: ["media console"], terms: ["media console", "tv console", "ตู้วางทีวี"] },
  { labels: ["cabinet"], terms: ["cabinet", "ตู้"] },
  { labels: ["wardrobe"], terms: ["wardrobe", "ตู้เสื้อผ้า"] },
  { labels: ["chest of drawers"], terms: ["chest of drawers", "ตู้ลิ้นชัก"] },
  { labels: ["display cabinet"], terms: ["display cabinet", "ตู้โชว์"] },
  { labels: ["pantry cabinet"], terms: ["pantry cabinet", "ตู้กับข้าว"] },
  { labels: ["vanity"], terms: ["vanity", "โต๊ะเครื่องแป้ง"] },
  { labels: ["bookcase"], terms: ["bookcase", "ตู้หนังสือ", "ชั้นหนังสือ"] },
  { labels: ["shelf", "shelving unit", "built-in shelving", "floating shelf", "wall shelf"], terms: ["shelf", "shelving", "ชั้นวาง", "ชั้นติดผนัง"] },
  { labels: ["bar cart"], terms: ["bar cart", "รถเข็นบาร์"] },
  { labels: ["bed", "bedframe"], terms: ["bed", "bedframe", "เตียง"] },
  { labels: ["lamp", "table lamp", "floor lamp", "wall lamp", "desk lamp", "arc lamp", "paper lamp", "woven lamp", "sconce", "lantern", "lantern lamp", "chandelier", "pendant light", "hanging light", "ceiling light", "ceiling lamp", "track lighting", "recessed light", "flush mount"], terms: ["lamp", "light", "lighting", "lantern", "โคมไฟ", "โคม", "หลอดไฟ"] },
  { labels: ["rug", "carpet", "area rug", "jute rug", "runner rug"], terms: ["rug", "carpet", "mat", "mats", "พรม", "พรมปูพื้น"] },
  { labels: ["curtain", "drapes", "blind", "shades"], terms: ["curtain", "drape", "blind", "ม่าน", "ผ้าม่าน"] },
  { labels: ["throw pillow", "cushion"], terms: ["pillow", "cushion", "หมอน", "หมอนอิง"] },
  { labels: ["blanket", "throw blanket", "bedding", "duvet"], terms: ["blanket", "duvet", "bedding", "ผ้าห่ม", "เครื่องนอน", "ผ้านวม"] },
  { labels: ["upholstery"], terms: ["upholstery", "ผ้าหุ้ม", "เบาะ"] },
  { labels: ["painting", "wall art", "poster", "tapestry"], terms: ["painting", "wall art", "poster", "tapestry", "ภาพวาด", "รูปภาพ", "พรมแขวนผนัง"] },
  { labels: ["photo frame", "picture frame"], terms: ["frame", "กรอบรูป"] },
  { labels: ["mirror", "wall mirror"], terms: ["mirror", "กระจก"] },
  { labels: ["vase", "ceramic vessel", "vase arrangement"], terms: ["vase", "แจกัน"] },
  { labels: ["sculpture", "statue"], terms: ["sculpture", "statue", "ประติมากรรม", "รูปปั้น"] },
  { labels: ["candle", "candle holder"], terms: ["candle", "เชิงเทียน", "เทียน"] },
  { labels: ["clock", "wall clock"], terms: ["clock", "นาฬิกา"] },
  { labels: ["tray"], terms: ["tray", "ถาด"] },
  { labels: ["decorative bowl"], terms: ["bowl", "ชาม", "ถ้วย"] },
  { labels: ["bookend"], terms: ["bookend", "ที่กั้นหนังสือ"] },
  { labels: ["basket", "woven basket"], terms: ["basket", "ตะกร้า"] },
  { labels: ["plant", "potted plant", "indoor plant", "tree", "hanging plant", "succulent"], terms: ["plant", "ต้นไม้", "กระถาง"] },
  { labels: ["flowers", "dried flowers", "pampas grass"], terms: ["flower", "flowers", "ดอกไม้", "หญ้าแพมพัส"] },
  { labels: ["planter"], terms: ["planter", "กระถางต้นไม้"] },
  { labels: ["fan", "ceiling fan", "standing fan"], terms: ["fan", "พัดลม"] },
  { labels: ["fireplace"], terms: ["fireplace", "เตาผิง"] },
  { labels: ["radiator"], terms: ["radiator", "เครื่องทำความร้อน"] },
  { labels: ["screen", "room divider", "folding screen"], terms: ["screen", "divider", "ฉากกั้น", "ฉาก"] },
  { labels: ["door handle"], terms: ["door handle", "มือจับประตู"] },
  { labels: ["cabinet hardware", "hardware"], terms: ["hardware", "อุปกรณ์", "มือจับ"] },
  { labels: ["faucet"], terms: ["faucet", "ก๊อกน้ำ"] },
  { labels: ["rattan", "wicker", "bamboo", "cane"], terms: ["rattan", "wicker", "bamboo", "cane", "หวาย", "ไม้ไผ่"] },
  { labels: ["terrazzo"], terms: ["terrazzo", "หินขัด"] },
  { labels: ["marble", "travertine"], terms: ["marble", "travertine", "หินอ่อน", "ทราเวอร์ทีน"] },
  { labels: ["concrete"], terms: ["concrete", "คอนกรีต"] },
  { labels: ["wood grain"], terms: ["wood", "wooden", "ไม้"] },
  { labels: ["brass accent"], terms: ["brass", "ทองเหลือง"] },
  { labels: ["chrome"], terms: ["chrome", "โครเมียม"] },
  { labels: ["boucle fabric"], terms: ["boucle", "bouclé", "บูเคล่"] },
  { labels: ["velvet"], terms: ["velvet", "กำมะหยี่"] },
  { labels: ["linen"], terms: ["linen", "ลินิน"] },
  { labels: ["leather"], terms: ["leather", "หนัง"] },
];

function matchesTitleTerm(title: string, term: string) {
  const normalizedTitle = title.toLowerCase();
  const normalizedTerm = term.toLowerCase();
  if (/^[a-z0-9 -]+$/.test(normalizedTerm)) {
    const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(normalizedTitle);
  }
  return normalizedTitle.includes(normalizedTerm);
}


const VISUAL_FEATURES: Array<{ weight: number; terms: string[] }> = [
  { weight: 4, terms: ["beige", "cream", "ivory", "off-white", "off white", "tan", "taupe", "brown", "gray", "grey", "black", "white", "green", "blue", "red", "yellow", "orange", "pink", "terracotta", "rust", "natural"] },
  { weight: 4, terms: ["jute", "wool", "cotton", "sisal", "rattan", "woven", "flatwoven", "flat-woven", "braided", "tufted", "shag", "high-pile", "low-pile", "plush", "textured", "loop pile", "natural fiber", "natural fibre", "handwoven", "hand-woven"] },
  { weight: 3, terms: ["geometric", "striped", "stripe", "floral", "abstract", "medallion", "solid", "checkered", "checked", "diamond", "vintage", "distressed", "traditional", "persian", "moroccan"] },
];

/** Scores explicit color, surface, and pattern matches in listing text. Missing details are neutral. */
export function scoreProductVisualMatch(query: string, title: string, snippet = "") {
  const target = query.toLowerCase();
  const listing = `${title} ${snippet}`.toLowerCase();
  let score = 0;
  for (const feature of VISUAL_FEATURES) {
    const requested = feature.terms.filter((term) => target.includes(term));
    if (requested.length === 0) continue;
    if (requested.some((term) => listing.includes(term))) score += feature.weight;
  }
  return score;
}

/** Match the page's primary title to a detected category; snippets are intentionally excluded. */
export function titleMatchesProductCategory(title: string, label: string) {
  const normalizedLabel = label.toLowerCase();
  const normalizedTitle = title.toLowerCase();
  if (normalizedLabel === "plant" && /\b(?:plant|flower)\s+pot\b|\bplanter\b|กระถาง/u.test(normalizedTitle) && !/artificial plant|ต้นไม้ปลอม/u.test(normalizedTitle)) {
    return false;
  }
  const group = CATEGORY_TERMS.find(({ labels }) => labels.includes(normalizedLabel));
  return (group?.terms ?? [label]).some((term) => matchesTitleTerm(title, term));
}

export function categoryFallbackQuery(label: string) {
  const group = CATEGORY_TERMS.find(({ labels }) => labels.includes(label.toLowerCase()));
  const terms = group?.terms ?? [label];
  return terms.map((term) => /\s/.test(term) ? `"${term}"` : term).join(" OR ");
}

/** Adds category aliases to the first search while retaining the item's visual descriptors. */
export function buildCategorySearchQuery(query: string, label: string) {
  const group = CATEGORY_TERMS.find(({ labels }) => labels.includes(label.toLowerCase()));
  if (!group) return query;
  const categoryTerms = [...group.terms].sort((a, b) => b.length - a.length);
  let descriptors = query;
  for (const term of categoryTerms) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
    descriptors = descriptors.replace(new RegExp(`(?:^|[^\p{L}\p{N}])${escaped}(?=$|[^\p{L}\p{N}])`, "giu"), " ");
  }
  descriptors = descriptors.replace(/[|()[\]{}]+/g, " ").replace(/\s+/g, " ").trim();
  const categoryQuery = categoryTerms.map((term) => /\s/.test(term) ? `"${term}"` : term).join(" OR ");
  return `(${categoryQuery})${descriptors ? ` ${descriptors}` : ""}`;
}

export async function searchWithCategoryFallback<T>(
  query: string,
  label: string,
  search: (query: string) => Promise<T[]>,
) {
  const primaryResults = await search(query);
  if (primaryResults.length > 0) return primaryResults;
  const fallbackQuery = categoryFallbackQuery(label);
  if (fallbackQuery.toLowerCase() === query.trim().toLowerCase()) return primaryResults;
  return search(fallbackQuery);
}
