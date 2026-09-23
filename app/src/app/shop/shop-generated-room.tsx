"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type en from "@/messages/en.json";
import type { StyleId } from "@/lib/styles";

type Strings = (typeof en)["shop"];
type Category = "curtain" | "chair" | "rug" | "storage";
type Material = "woven" | "patterned" | "high-pile" | "green-high-pile" | "smooth" | "other";
type Hotspot = { category: Category; material: Material; x: number; y: number };
type SavedRoom = { dataUrl: string; style: StyleId; hotspots?: Hotspot[] };
type ProductRef = { index: number; href: string; vendor: string };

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

export default function ShopGeneratedRoom({ strings: t }: { strings: Strings }) {
  const [room, setRoom] = useState<SavedRoom | null>(null);
  const [selected, setSelected] = useState(0);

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

  if (!room.hotspots?.length) {
    return (
      <section className="max-w-xl py-14">
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.eyebrow}</p>
        <h1 className="font-display text-4xl font-semibold text-ink mb-4">{t.analysisTitle}</h1>
        <p className="mb-7 leading-relaxed text-body">{t.analysisLead}</p>
        <Link href="/try" className="inline-block bg-accent px-5 py-3 text-sm font-medium text-white">{t.analysisAction}</Link>
      </section>
    );
  }

  const hotspots = room.hotspots;
  const recommendations = hotspots.map((hotspot) => {
    const standard = catalogue[room.style][hotspot.category];
    const rugVariant = hotspot.category === "rug" && (hotspot.material === "woven" || hotspot.material === "patterned" || hotspot.material === "high-pile" || hotspot.material === "green-high-pile")
      ? hotspot.material
      : null;
    const link = rugVariant ? rugLinks[rugVariant] : standard;
    const product = rugVariant
      ? t.rugVariants[rugVariant]
      : t.products[room.style as keyof typeof t.products][standard.index];
    return { ...hotspot, ...link, product };
  });
  const active = recommendations[Math.min(selected, recommendations.length - 1)];

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-2xl mb-8">
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-[1.05] mb-4">{t.title}</h1>
        <p className="text-base md:text-lg leading-relaxed text-body">{t.lead}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="relative overflow-hidden bg-pale shadow-[0_22px_60px_rgba(54,35,24,.18)]">
          {/* The after-image is saved locally in this browser between the two screens. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={room.dataUrl} alt={t.imageAlt} className="block w-full h-auto" />
          {recommendations.map((recommendation, index) => (
            <button
              key={`${recommendation.category}-${index}`}
              type="button"
              aria-label={recommendation.product.name}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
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
          <p className="mt-3 text-xs leading-relaxed text-muted">{t.availability}</p>
        </aside>
      </div>
    </section>
  );
}
