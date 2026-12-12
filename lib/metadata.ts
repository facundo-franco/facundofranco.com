import type { Metadata } from "next";
import { SITE, SITE_L, X_HANDLE } from "./site";
import { href, LOCALES, OG_LOCALE, type Locale } from "./i18n";

// hreflang alternates for an English path: every language, plus x-default
// (English) for visitors whose language has no version.
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LOCALES) out[l] = SITE.url + href(l, path);
  out["x-default"] = SITE.url + href("en", path);
  return out;
}

// Base metadata applied to every route of a language; pages override
// title/description/canonical.
export function baseMetadata(locale: Locale): Metadata {
  const { title, description } = SITE_L[locale];
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: title,
      template: "%s | Facundo Franco",
    },
    description,
    applicationName: "Facundo Franco",
    authors: [{ name: "Facundo Franco", url: SITE.url }],
    robots: "index, follow, max-image-preview:large",
    appleWebApp: {
      capable: true,
      title: "Facundo Franco",
      statusBarStyle: "black-translucent",
    },
    openGraph: {
      type: "website",
      siteName: "Facundo Franco",
      locale: OG_LOCALE[locale],
      url: SITE.url + href(locale, "/"),
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      creator: X_HANDLE,
      title,
      description,
    },
  };
}

type PageMetaInput = {
  locale: Locale;
  /** Full page title, used as-is (no template) for <title>, og:title and twitter:title. */
  title?: string;
  description?: string;
  /** The English path; the Spanish one is derived from it. */
  path: string;
  ogType?: "website" | "article" | "profile";
  /** False for pages that exist in one language only (articles): no hreflang. */
  translated?: boolean;
};

// Small helper so pages don't hand-roll canonical, hreflang and OG each time.
// Next replaces (does not deep-merge) openGraph/twitter per route, so we emit
// the complete objects here. og:image / twitter:image come from each route's
// opengraph-image / twitter-image files.
export function pageMetadata({
  locale,
  title,
  description,
  path,
  ogType = "website",
  translated = true,
}: PageMetaInput): Metadata {
  const fullTitle = title ?? SITE_L[locale].title;
  const desc = description ?? SITE_L[locale].description;
  const url = SITE.url + href(locale, path);
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: translated ? { canonical: url, languages: languageAlternates(path) } : { canonical: url },
    openGraph: {
      ...(ogType === "profile"
        ? { type: "profile", firstName: "Facundo", lastName: "Franco" }
        : { type: ogType }),
      siteName: "Facundo Franco",
      locale: OG_LOCALE[locale],
      ...(translated
        ? { alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]) }
        : {}),
      url,
      title: fullTitle,
      description: desc,
    },
    twitter: {
      card: "summary_large_image",
      creator: X_HANDLE,
      title: fullTitle,
      description: desc,
    },
  };
}
