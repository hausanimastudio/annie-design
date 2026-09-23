import Link from "next/link";
import { getLocale, getMessages } from "@/lib/i18n";

export default async function Home() {
  const t = getMessages(await getLocale());
  return (
    <section className="grid gap-10 py-16 md:grid-cols-2 md:items-center">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-accent font-medium mb-3">{t.home.eyebrow}</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-[1.05] mb-5">{t.home.headline}</h1>
        <p className="text-lg leading-relaxed mb-8">{t.home.lead}</p>
        <Link href="/try" className="inline-block bg-accent text-white px-6 py-3 font-medium hover:opacity-90">
          {t.home.cta}
        </Link>
        <Link href="/demo" className="ml-5 inline-block border-b border-ink pb-1 text-sm font-medium text-ink hover:text-accent hover:border-accent">
          {t.home.demoCta}
        </Link>
        <p className="mt-6 text-sm text-muted">{t.home.principle}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <figure className="aspect-[4/5] bg-pale border border-line flex items-end p-3">
          <figcaption className="text-xs text-muted">{t.home.beforeLabel}</figcaption>
        </figure>
        <figure className="aspect-[4/5] bg-pale border border-dashed border-line flex items-end p-3">
          <figcaption className="text-xs text-muted">{t.home.afterLabel}</figcaption>
        </figure>
        <p className="col-span-2 text-xs text-muted">{t.home.placeholder}</p>
      </div>
    </section>
  );
}
