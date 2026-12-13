import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, isLocale } from "@/lib/i18n";

// Stores the visitor's language as a server-set cookie. The client also sets
// it with document.cookie for an instant switch, but Safari caps script-set
// cookies at seven days; one from an HTTP response keeps its full year.
export async function POST(req: NextRequest) {
  const locale = await req.text().then((t) => t.trim()).catch(() => "");
  if (!isLocale(locale)) return new NextResponse(null, { status: 400 });

  const res = new NextResponse(null, { status: 204 });
  res.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
