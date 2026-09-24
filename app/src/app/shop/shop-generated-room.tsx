"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent, type PointerEvent } from "react";
import type en from "@/messages/en.json";
import type { CuratedProduct, CuratedRecommendation } from "@/lib/demo-placeholders";
import type { StyleId } from "@/lib/styles";

type Strings = (typeof en)["shop"];
type Category = "curtain" | "chair" | "rug" | "storage";
type Material = "woven" | "patterned" | "high-pile" | "green-high-pile" | "smooth" | "other";
type Hotspot = { category: Category; material: Material; x: number; y: number };
type SavedRoom = { dataUrl: string; style: StyleId; hotspots?: Hotspot[]; recommendations?: CuratedRecommendation[] };
type ProductRef = { index: number; href: string; vendor: string };
type SimilarItem = { name: string; vendor: string; href: string; note: string };

function asSimilarItem(product: CuratedProduct): SimilarItem {
  return { name: product.name, vendor: product.vendor, href: product.href, note: product.reason };
}

const catalogue: Record<StyleId, Record<Category, ProductRef>> = {
  "dopamine-decor": { curtain: { index: 0, href: "https://www.homepro.co.th/p/1262290", vendor: "HomePro" }, chair: { index: 1, href: "https://www.homepro.co.th/p/1112338", vendor: "HomePro" }, rug: { index: 2, href: "https://www.ikea.com/th/en/p/ikea-ps-2026-rug-low-pile-off-white-red-30619401/", vendor: "IKEA" }, storage: { index: 3, href: "https://www.indexlivingmall.com/120027949", vendor: "Index Living Mall" } },
  "indochine-vintage": { curtain: { index: 0, href: "https://www.homepro.co.th/p/1262290", vendor: "HomePro" }, chair: { index: 1, href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676", vendor: "DoHome" }, rug: { index: 2, href: "https://www.ikea.com/th/en/p/lohals-rug-flatwoven-natural-50511287/", vendor: "IKEA" }, storage: { index: 3, href: "https://www.homepro.co.th/p/1257781", vendor: "HomePro" } },
  japandi: { curtain: { index: 0, href: "https://www.homepro.co.th/p/1306643", vendor: "HomePro" }, chair: { index: 1, href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676", vendor: "DoHome" }, rug: { index: 2, href: "https://www.ikea.com/th/en/p/aerende-rug-high-pile-off-white-50628782/", vendor: "IKEA" }, storage: { index: 3, href: "https://www.indexlivingmall.com/120027949", vendor: "Index Living Mall" } },
  "tropical-brutalism": { curtain: { index: 0, href: "https://www.homepro.co.th/p/1306643", vendor: "HomePro" }, chair: { index: 1, href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676", vendor: "DoHome" }, rug: { index: 2, href: "https://www.ikea.com/th/en/p/lohals-rug-flatwoven-natural-50511287/", vendor: "IKEA" }, storage: { index: 3, href: "https://www.indexlivingmall.com/120027949", vendor: "Index Living Mall" } },
  "modern-minimalism": { curtain: { index: 0, href: "https://www.homepro.co.th/p/1306643", vendor: "HomePro" }, chair: { index: 1, href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676", vendor: "DoHome" }, rug: { index: 2, href: "https://www.ikea.com/th/en/p/aerende-rug-high-pile-off-white-50628782/", vendor: "IKEA" }, storage: { index: 3, href: "https://www.indexlivingmall.com/120027949", vendor: "Index Living Mall" } },
  "tropical-bohemian": { curtain: { index: 0, href: "https://www.homepro.co.th/p/1306643", vendor: "HomePro" }, chair: { index: 1, href: "https://www.homepro.co.th/p/1112338", vendor: "HomePro" }, rug: { index: 2, href: "https://www.ikea.com/th/en/p/ikea-ps-2026-rug-low-pile-off-white-red-30619401/", vendor: "IKEA" }, storage: { index: 3, href: "https://www.indexlivingmall.com/120027949", vendor: "Index Living Mall" } },
};

const rugLinks: Record<"woven" | "patterned" | "high-pile" | "green-high-pile", ProductRef> = {
  woven: { index: 0, href: "https://www.ikea.com/th/en/p/lohals-rug-flatwoven-natural-50511287/", vendor: "IKEA" },
  patterned: { index: 0, href: "https://www.ikea.com/th/en/p/ikea-ps-2026-rug-low-pile-off-white-red-30619401/", vendor: "IKEA" },
  "high-pile": { index: 0, href: "https://www.ikea.com/th/en/p/aerende-rug-high-pile-off-white-50628782/", vendor: "IKEA" },
  "green-high-pile": { index: 0, href: "https://www.ikea.com/th/en/p/tagspar-rug-high-pile-green-30576699/", vendor: "IKEA" },
};

// Starter data for the visual-search experience. Every option goes to a
// retailer product page, never to a vendor home page. More options can be
// added safely as the verified catalogue grows.
const similarItems: Record<Category, SimilarItem[]> = {
  curtain: [
    { name: "MALINE UV green eyelet curtain", vendor: "HomePro", href: "https://www.homepro.co.th/p/1262290", note: "A saturated option for a more layered window treatment." },
    { name: "CURVE UV cream eyelet curtain", vendor: "HomePro", href: "https://www.homepro.co.th/p/1306643", note: "A quieter, light-filtering alternative." },
  ],
  chair: [
    { name: "SPRING CHOCO woven rattan chair", vendor: "HomePro", href: "https://www.homepro.co.th/p/1112338", note: "A relaxed woven option for a warm, tropical feel." },
    { name: "DECOS SC037 woven chair", vendor: "DoHome", href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676", note: "A darker, more structured woven alternative." },
  ],
  rug: [
    { name: "LOHALS natural jute rug", vendor: "IKEA", href: "https://www.ikea.com/th/en/p/lohals-rug-flatwoven-natural-50511287/", note: "A natural flatweave with visible texture." },
    { name: "ÄRENDE off-white high-pile rug", vendor: "IKEA", href: "https://www.ikea.com/th/en/p/aerende-rug-high-pile-off-white-50628782/", note: "A soft, quiet option for a minimal room." },
    { name: "IKEA PS 2026 graphic rug", vendor: "IKEA", href: "https://www.ikea.com/th/en/p/ikea-ps-2026-rug-low-pile-off-white-red-30619401/", note: "A bolder pattern for a playful or collected room." },
  ],
  storage: [
    { name: "MIYAZAKI walnut sideboard", vendor: "Index Living Mall", href: "https://www.indexlivingmall.com/120027949", note: "A clean, warm-timber storage choice." },
    { name: "Warm timber storage cabinet", vendor: "HomePro", href: "https://www.homepro.co.th/p/1257781", note: "A compact alternative for adding practical storage." },
  ],
};

export default function ShopGeneratedRoom({ strings: t }: { strings: Strings }) {
  const [room, setRoom] = useState<SavedRoom | null>(null);
  const [selected, setSelected] = useState(0);
  const [lensMode, setLensMode] = useState(false);
  const [lensPosition, setLensPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("annie-design:latest-room");
      if (!saved) return;
      try {
        setRoom(JSON.parse(saved) as SavedRoom);
      } catch {
        sessionStorage.removeItem("annie-design:latest-room");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!room) {
    return (
      <section className="max-w-xl py-14">
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.eyebrow}</p>
        <h1 className="font-display text-4xl font-semibold text-ink mb-4">{t.emptyTitle}</h1>
        <p className="mb-7 leading-relaxed text-body">{t.emptyLead}</p>
        <Link href="/try" className="inline-block bg-accent px-5 py-3 text-sm font-medium text-white">{t.emptyAction}</Link>
      </section>
    );
  }

  if (!room.hotspots?.length && !room.recommendations?.length) {
    return (
      <section className="max-w-xl py-14">
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.eyebrow}</p>
        <h1 className="font-display text-4xl font-semibold text-ink mb-4">{t.analysisTitle}</h1>
        <p className="mb-7 leading-relaxed text-body">{t.analysisLead}</p>
        <Link href="/try" className="inline-block bg-accent px-5 py-3 text-sm font-medium text-white">{t.analysisAction}</Link>
      </section>
    );
  }

  const fallbackRecommendations = (room.hotspots ?? []).map((hotspot) => {
    const standard = catalogue[room.style][hotspot.category];
    const rugVariant = hotspot.category === "rug" && (hotspot.material === "woven" || hotspot.material === "patterned" || hotspot.material === "high-pile" || hotspot.material === "green-high-pile")
      ? hotspot.material
      : null;
    const link = rugVariant ? rugLinks[rugVariant] : standard;
    const product = rugVariant
      ? t.rugVariants[rugVariant]
      : t.products[room.style as keyof typeof t.products][standard.index];
    const options = similarItems[hotspot.category];
    const primary: SimilarItem = { name: product.name, vendor: link.vendor, href: link.href, note: product.reason };
    const alternatives = options.filter((option) => option.href !== primary.href);
    return { ...hotspot, ...link, product, primary, alternatives };
  });
  const recommendations = room.recommendations?.length
    ? room.recommendations.map((recommendation) => {
        const product = recommendation.products[0]!;
        const alternatives = recommendation.products.slice(1);
        return {
          ...recommendation,
          product,
          href: product.href,
          vendor: product.vendor,
          primary: asSimilarItem(product),
          alternatives: alternatives.map(asSimilarItem),
        };
      })
    : fallbackRecommendations;
  const active = recommendations[Math.min(selected, recommendations.length - 1)];

  function updateLensPosition(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setLensPosition({
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100,
    });
  }

  function captureNearestProduct(event: MouseEvent<HTMLDivElement>) {
    if (!lensMode || (event.target as HTMLElement).closest("button")) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    const nearest = recommendations.reduce((bestIndex, item, index) => {
      const distance = Math.hypot(item.x - x, item.y - y);
      const bestDistance = Math.hypot(recommendations[bestIndex].x - x, recommendations[bestIndex].y - y);
      return distance < bestDistance ? index : bestIndex;
    }, 0);
    setSelected(nearest);
    setLensMode(false);
  }

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-2xl mb-8">
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-[1.05] mb-4">{t.title}</h1>
        <p className="text-base md:text-lg leading-relaxed text-body">{t.lead}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div
          className={`relative overflow-hidden bg-pale shadow-[0_22px_60px_rgba(54,35,24,.18)] ${lensMode ? "cursor-crosshair" : ""}`}
          onPointerMove={lensMode ? updateLensPosition : undefined}
          onClick={captureNearestProduct}
        >
          {/* The after-image is saved locally in this browser between the two screens. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={room.dataUrl} alt={t.imageAlt} className="block w-full h-auto" />
          <button
            type="button"
            aria-pressed={lensMode}
            onClick={(event) => {
              event.stopPropagation();
              setLensMode((enabled) => !enabled);
            }}
            className={`absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium shadow-lg transition-colors ${lensMode ? "bg-accent text-white" : "bg-white/95 text-ink hover:bg-white"}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
              <rect x="4.5" y="4.5" width="12.6" height="12.6" rx="2" />
              <path d="m15.5 15.5 5 5M8 10.8h5.6M10.8 8v5.6" />
            </svg>
            {lensMode ? t.lensActive : t.lensLabel}
          </button>
          {lensMode && (
            <>
              <div className="pointer-events-none absolute inset-x-0 top-0 bg-ink/75 px-4 py-2.5 pr-40 text-sm text-white sm:pr-44">
                {t.lensInstruction}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-2xl border-[3px] border-white shadow-[0_2px_16px_rgba(0,0,0,.55)]"
                style={{
                  left: `${lensPosition.x}%`,
                  top: `${lensPosition.y}%`,
                  backgroundImage: `url("${room.dataUrl}")`,
                  backgroundSize: "250% 250%",
                  backgroundPosition: `${lensPosition.x}% ${lensPosition.y}%`,
                }}
              />
            </>
          )}
          {recommendations.map((recommendation, index) => (
            <button
              key={`${recommendation.category}-${index}`}
              type="button"
              aria-label={recommendation.product.name}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              onMouseEnter={() => setSelected(index)}
              onFocus={() => setSelected(index)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border-2 border-white text-sm font-semibold shadow-lg ring-2 ring-black/10 transition ${selected === index ? "bg-accent text-white scale-110" : "bg-paper/95 text-ink hover:bg-white hover:scale-110"}`}
              style={{ left: `${recommendation.x}%`, top: `${recommendation.y}%` }}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <aside className="border border-line bg-panel p-5 lg:sticky lg:top-5">
          <p className="text-xs uppercase tracking-[0.12em] text-muted mb-4">{t.itemLabel} {selected + 1} / {recommendations.length}</p>
          <h2 className="font-display text-3xl font-semibold leading-none text-ink mb-2">{active.product.name}</h2>
          <p className="text-sm leading-relaxed text-body mb-4">{active.product.detail}</p>
          <p className="border-y border-line py-3 font-medium text-ink mb-4">{t.priceLabel}: {active.product.price}</p>
          <p className="text-sm leading-relaxed text-body mb-5">{active.product.reason}</p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted mb-2">{t.vendorLabel}</p>
          <a href={active.href} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center bg-ink px-4 py-3 text-sm font-medium text-white hover:bg-accent transition-colors">
            {`${t.openVendor.replace("{vendor}", active.vendor)}`} ↗
          </a>
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-xs uppercase tracking-[0.12em] text-muted mb-3">Similar pieces to compare</p>
            <div className="grid gap-2">
              {[active.primary, ...active.alternatives].map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="group border border-line bg-paper p-3 transition-colors hover:border-accent hover:bg-white">
                  <span className="block text-sm font-medium text-ink group-hover:text-accent">{item.name} ↗</span>
                  <span className="mt-1 block text-xs text-muted">{item.vendor} · {item.note}</span>
                </a>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">{t.availability}</p>
        </aside>
      </div>
    </section>
  );
}
