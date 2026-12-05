import { NextRequest, NextResponse } from "next/server";
import { LOCALES, LOCALE_COOKIE } from "@/lib/i18n";

// GET /api/locale?l=nl&back=/try  -> sets the cookie and sends the visitor back.
export async function GET(req: NextRequest) {
  const l = (req.nextUrl.searchParams.get("l") ?? "en").trim().toLowerCase();
  const back = req.nextUrl.searchParams.get("back") ?? "/";
  const locale = (LOCALES as readonly string[]).includes(l) ? l : "en";
  const res = NextResponse.redirect(new URL(back.startsWith("/") ? back : "/", req.nextUrl.origin));
  res.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}
