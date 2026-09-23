"use client";

import { useState } from "react";

type Hotspot = {
  name: string;
  detail: string;
  price: string;
  position: string;
};

type Strings = {
  eyebrow: string;
  title: string;
  lead: string;
  imageAlt: string;
  itemLabel: string;
  ideaLabel: string;
  vendorLabel: string;
  availability: string;
  openVendor: string;
  directional: string;
  hotspots: Hotspot[];
};

type Product = {
  href: string;
  x: string;
  y: string;
  vendor: string;
  kind: "match" | "idea";
};

const products: Product[] = [
  // Coordinates are reviewed against the supplied after-image, rather than spaced as a generic overlay.
  { href: "https://www.homepro.co.th/p/1262290", x: "5%", y: "31%", vendor: "HomePro", kind: "match" },
  { href: "https://www.homepro.co.th/p/1257781", x: "65%", y: "36%", vendor: "HomePro", kind: "match" },
  { href: "https://www.dohome.co.th/product/heap-steel-chair-no-sc037-brown-10254676", x: "50%", y: "40%", vendor: "DoHome", kind: "match" },
  { href: "https://www.ikea.com/th/en/p/lohals-rug-flatwoven-natural-50511287/", x: "60%", y: "86%", vendor: "IKEA", kind: "match" },
];

export default function ShopTheRoom({ strings: t }: { strings: Strings }) {
  const [selected, setSelected] = useState(0);
  const item = t.hotspots[selected];
  const product = products[selected];

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-2xl mb-8">
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-[1.05] mb-4">{t.title}</h1>
        <p className="text-base md:text-lg leading-relaxed text-body">{t.lead}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="relative overflow-hidden bg-[#3b281e] shadow-[0_22px_60px_rgba(54,35,24,.18)]">
          {/* The supplied, generated after-image is intentionally shown full-frame. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/demo/indochine-living-room.png" alt={t.imageAlt} className="block w-full h-auto" />
          {products.map((product, index) => (
            <button
              key={product.href}
              type="button"
              aria-label={t.hotspots[index].name}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/80 text-sm font-semibold shadow-lg transition ${selected === index ? "bg-accent text-white scale-110" : "bg-paper/90 text-ink hover:bg-white hover:scale-110"}`}
              style={{ left: product.x, top: product.y }}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <aside className="border border-line bg-panel p-5 lg:sticky lg:top-5">
          <p className="text-xs uppercase tracking-[0.12em] text-muted mb-4">{product.kind === "idea" ? t.ideaLabel : t.itemLabel} {selected + 1} / {products.length}</p>
          <h2 className="font-display text-3xl font-semibold leading-none text-ink mb-2">{item.name}</h2>
          <p className="text-sm leading-relaxed text-body mb-4">{item.detail}</p>
          <p className="font-medium text-ink border-y border-line py-3 mb-4">{item.price}</p>
          <p className="text-sm leading-relaxed mb-5">{item.position}</p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted mb-2">{t.vendorLabel}</p>
          <a href={product.href} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center bg-ink px-4 py-3 text-sm font-medium text-white hover:bg-accent transition-colors">
            {t.openVendor.replace("{vendor}", product.vendor)} ↗
          </a>
          <p className="mt-3 text-xs leading-relaxed text-muted">{t.availability}</p>
        </aside>
      </div>
      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">{t.directional}</p>
    </section>
  );
}
