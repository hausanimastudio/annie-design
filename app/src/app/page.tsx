import Link from "next/link";
import { getLocale, getMessages } from "@/lib/i18n";

export default async function Home() {
  const t = getMessages(await getLocale());
  return (
    <section className="relative isolate grid min-h-[calc(100svh-10rem)] content-center gap-10 py-12 md:grid-cols-[0.95fr_1.05fr] md:items-center md:gap-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -bottom-[1cm] z-0 overflow-visible">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/demo/moon-background.png" alt="" className="absolute left-0 top-0 w-[87.12vw] max-w-[1135.2px] opacity-50 mix-blend-multiply" />
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden xl:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/eucalyptus/left-sprig.png" alt="" className="absolute top-1/2 h-[75vh] w-auto max-w-none -translate-y-1/2 opacity-45 mix-blend-multiply" style={{ left: "calc(-6vw + 3cm)", top: "calc(50% + 2cm)", transform: "scaleX(-1) scaleY(-1) scale(1.1)" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/eucalyptus/sprig-right.png" alt="" className="absolute -right-[2cm] top-1/2 h-[96vh] w-auto max-w-none opacity-45 mix-blend-multiply" style={{ transform: "translateY(-50%) scaleX(-1) scaleY(1.15) rotate(-4deg)" }} />
      </div>
      <div className="relative z-10">
        <p className="text-xs tracking-[0.14em] text-accent font-medium mb-3">{t.home.eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-[1.05] mb-5">{t.home.headline}</h1>
        <p className="text-lg leading-relaxed mb-8">{t.home.lead}</p>
        <Link href="/try" className="inline-block bg-accent text-white px-6 py-3 font-medium hover:opacity-90">
          {t.home.cta}
        </Link>
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-3">
        <figure className="relative aspect-[4/3] overflow-hidden border border-line bg-pale">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/demo/room-before.jpg" alt="Living room before redesign" className="absolute inset-0 h-full w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-white/85 p-3 text-xs text-muted">{t.home.beforeLabel}</figcaption>
        </figure>
        <figure className="relative aspect-[4/3] overflow-hidden border border-line bg-pale">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/demo/room-after.jpeg" alt="Living room after redesign" className="absolute inset-0 h-full w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-white/85 p-3 text-xs text-muted">{t.home.afterLabel}</figcaption>
        </figure>
      </div>
    </section>
  );
}
