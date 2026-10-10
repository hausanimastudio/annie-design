import assert from "node:assert/strict";
import test from "node:test";
import { buildCategorySearchQuery, categoryFallbackQuery, scoreProductVisualMatch, searchWithCategoryFallback, titleMatchesProductCategory } from "../src/lib/product-title-match.ts";
import { rankProductsByVisualSimilarity } from "../src/lib/product-visual-rank.ts";
import { productThumbnailUrl } from "../src/lib/product-thumbnail.ts";

test("accepts Thai and English names for the detected category", () => {
  assert.equal(titleMatchesProductCategory("เบาะรองนั่ง HOME LIVING STYLE", "pouf"), true);
  assert.equal(titleMatchesProductCategory("Round floor cushion", "pouf"), true);
  assert.equal(titleMatchesProductCategory("Folding multipurpose mat", "rug"), true);
  assert.equal(titleMatchesProductCategory("โซฟา 3 ที่นั่ง", "couch"), true);
  assert.equal(titleMatchesProductCategory("พรมทอเรียบ", "rug"), true);
});

test("does not accept a chair page just because its snippet may mention rugs", () => {
  assert.equal(titleMatchesProductCategory("Modern accent chair", "rug"), false);
  assert.equal(titleMatchesProductCategory("เก้าอี้นั่งเล่น", "rug"), false);
});

test("matches the detected category rather than a neighboring furniture category", () => {
  assert.equal(titleMatchesProductCategory("Dining table", "side table"), false);
  assert.equal(titleMatchesProductCategory("โต๊ะข้าง", "side table"), true);
});

test("does not confuse a plant pot listing with the detected live plant", () => {
  assert.equal(titleMatchesProductCategory("HASSELBUKETT plant pot, beige", "plant"), false);
  assert.equal(titleMatchesProductCategory("Artificial plant in a pot", "plant"), true);
});

test("retries once with category terms when the detailed search has no products", async () => {
  const queries = [];
  const products = await searchWithCategoryFallback("natural fiber area rug", "rug", async (query) => {
    queries.push(query);
    return query === "natural fiber area rug" ? [] : [{ title: "Flatwoven mat" }];
  });
  assert.deepEqual(products, [{ title: "Flatwoven mat" }]);
  assert.equal(queries.length, 2);
  assert.equal(queries[1], categoryFallbackQuery("rug"));
  assert.match(queries[1], /rug/);
  assert.match(queries[1], /mat/);
});

test("does not run the broad fallback if the detailed search already found products", async () => {
  const queries = [];
  const products = await searchWithCategoryFallback("natural fiber area rug", "rug", async (query) => {
    queries.push(query);
    return [{ title: "A rug" }];
  });
  assert.deepEqual(products, [{ title: "A rug" }]);
  assert.deepEqual(queries, ["natural fiber area rug"]);
});

test("does not substitute a vendor favicon when a product thumbnail is missing", () => {
  assert.equal(productThumbnailUrl("https://images.example/product.jpg"), "https://images.example/product.jpg");
  assert.equal(productThumbnailUrl(undefined), "");
  assert.equal(productThumbnailUrl("  "), "");
});


test("appearance features rank matching rug color and texture above generic rugs", () => {
  const target = "rug beige natural fiber woven texture";
  const close = scoreProductVisualMatch(target, "Beige handwoven natural fiber area rug");
  const generic = scoreProductVisualMatch(target, "Modern area rug");
  assert.ok(close > generic);
});

test("visual ranking uses candidate photo comparison and preserves non-ranked products", async (t) => {
  const products = [
    { title: "first", price: "", imageUrl: "https://images.example/first.jpg", shopLink: "", vendor: "A" },
    { title: "second", price: "", imageUrl: "https://images.example/second.jpg", shopLink: "", vendor: "B" },
    { title: "no photo", price: "", imageUrl: "", shopLink: "", vendor: "C" },
  ];
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ rankedIds: ["2", "1"] }) } }] }), { status: 200 });
  const ranked = await rankProductsByVisualSimilarity(products, "data:image/jpeg;base64,dGVzdA==", "test-key");
  assert.deepEqual(ranked.map((product) => product.title), ["second", "first", "no photo"]);
});


test("includes ottoman and pouf synonyms in the primary query while retaining appearance descriptors", () => {
  const query = buildCategorySearchQuery("round beige woven ottoman", "ottoman");
  assert.match(query, /\bottoman\b/);
  assert.match(query, /\bpouf\b/);
  assert.match(query, /\bfootstool\b/);
  assert.match(query, /round beige woven/);
});
