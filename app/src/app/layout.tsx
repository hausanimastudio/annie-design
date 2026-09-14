import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Instrument_Sans, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { getLocale, getMessages, otherLocale } from "@/lib/i18n";

// Placeholder type until the brand exists (T13): the same three faces as the board theme,
// plus Noto Sans Thai so Thai is set with the same care as English (D24).
const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600"] });
const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const thai = Noto_Sans_Thai({ variable: "--font-thai", subsets: ["thai"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Annie Design",
  description: "Your room, a few better choices, and where to buy them.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const t = getMessages(locale);
  const other = otherLocale(locale);
  return (
    <html lang={locale} className={`${display.variable} ${sans.variable} ${thai.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-body">
        <header className="mx-auto w-full max-w-5xl px-6 py-5 flex items-center justify-between border-b border-line">
          <Link href="/" className="font-display text-xl font-semibold text-ink tracking-wide">
            {t.brand}
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/try" className="text-ink hover:text-accent">{t.nav.try}</Link>
            <a href={`/api/locale?l=${other}`} className="text-muted hover:text-accent">{t.nav.language}</a>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-5xl px-6 flex-1">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-6 py-10 text-sm text-muted border-t border-line flex flex-wrap gap-2 justify-between">
          <span>{t.footer.consult} <a href="#" className="text-accent">{t.footer.consultLink}</a></span>
          <span>© {new Date().getFullYear()} {t.brand}</span>
        </footer>
      </body>
    </html>
  );
}
