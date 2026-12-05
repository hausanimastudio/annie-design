// Locale handling without a library: a cookie decides, English is the fallback,
// and every string lives in src/messages/<locale>.json (D24). Annie owns th.json (T28).
import { cookies } from "next/headers";
import en from "@/messages/en.json";
import th from "@/messages/th.json";
import nl from "@/messages/nl.json";
import fr from "@/messages/fr.json";
import es from "@/messages/es.json";

export const LOCALES = ["en", "th", "nl", "fr", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_COOKIE = "locale";

const messages: Record<Locale, typeof en> = {
  en,
  th: th as unknown as typeof en,
  nl: nl as unknown as typeof en,
  fr: fr as unknown as typeof en,
  es: es as unknown as typeof en,
};

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const v = store.get(LOCALE_COOKIE)?.value;
  return (LOCALES as readonly string[]).includes(v ?? "") ? (v as Locale) : "en";
}

export function getMessages(locale: Locale) {
  return messages[locale];
}

/** Fill "{n}"-style placeholders. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "th" : "en";
}
