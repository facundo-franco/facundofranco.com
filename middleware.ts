import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, href, isLocale, localeOf, stripLocale } from "@/lib/i18n";
import { PAGE_UPDATED } from "@/lib/site";

// Keeps visitors in the language they chose. The cookie is set only when they
// pick one (the EN / ES switcher or the Spanish suggestion); without it,
// nothing happens, so search engines and first visits always get the URL they
// asked for. English stays the default.
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const preferred = req.cookies.get(LOCALE_COOKIE)?.value;
  if (!isLocale(preferred) || localeOf(pathname) === preferred) return passLocale(req);
  // Articles are English-only for now: no Spanish twin to send anyone to.
  if (pathname.startsWith("/writing/")) return passLocale(req);

  const url = req.nextUrl.clone();
  url.pathname = href(preferred, pathname);
  url.search = search;
  return NextResponse.redirect(url, 307);
}

// Spanish URLs that match no page get the Spanish 404 page (app/es/404),
// with a 404 status. English ones fall through to app/not-found.tsx.
const PAGES = new Set<string>(Object.keys(PAGE_UPDATED));

function passLocale(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (localeOf(pathname) === "es" && !PAGES.has(stripLocale(pathname).replace(/\/$/, "") || "/")) {
    return NextResponse.rewrite(new URL("/es/404", req.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  // Pages only: not Next internals, files with an extension (images, the
  // sitemap, llms.txt, social cards), or the generated apple-icon.
  matcher: ["/((?!_next/|api/|apple-icon|.*\\.[^/]+$).*)"],
};
