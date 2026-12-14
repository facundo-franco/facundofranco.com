// Languages. English is the default and lives at the root (/about); Spanish
// lives under /es (/es/about). Every page exists in both, with the same slug.
//
// To add or change copy, edit the page's file in i18n/: each one holds the
// English and the Spanish side by side, and TypeScript fails the build if one
// language is missing something the other has.

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** A value given in every language, e.g. { en: "About", es: "Sobre mí" }. */
export type Localized<T = string> = Record<Locale, T>;

// The visitor's chosen language, set only when they pick one (footer switcher
// or the first-visit prompt). Read by middleware.ts to keep them in that language.
export const LOCALE_COOKIE = "lang";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
/**
 * Cookie value for "closed the language prompt without choosing", kept only
 * for the browser session: no redirects, and the prompt asks again next visit.
 * (The old year-long value, "dismissed", is ignored so the prompt returns.)
 */
export const LOCALE_DISMISSED = "closed";

export const LOCALE_LABEL: Record<Locale, { name: string }> = {
  en: { name: "English" },
  es: { name: "Español" },
};

// Open Graph locales, and the BCP 47 tags for hreflang and inLanguage.
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", es: "es_LA" };
export const HTML_LANG: Record<Locale, string> = { en: "en", es: "es" };

export const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);

/** The locale a pathname belongs to. */
export function localeOf(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") || pathname.startsWith("/es#")
    ? "es"
    : "en";
}

/** The path without its locale prefix: "/es/about" → "/about", "/es" → "/". */
export function stripLocale(pathname: string): string {
  if (localeOf(pathname) !== "es") return pathname;
  const rest = pathname.slice(3);
  return rest === "" || rest.startsWith("#") ? `/${rest}` : rest;
}

/**
 * A site path in a given language. Takes English paths, with or without a
 * hash: href("es", "/about") → "/es/about"; href("es", "/#contact") → "/es#contact".
 * External URLs, mailto: and bare #hash links are returned unchanged.
 */
export function href(locale: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  const base = stripLocale(path);
  if (locale === "en") return base;
  if (base === "/") return "/es";
  if (base.startsWith("/#")) return `/es${base.slice(1)}`;
  return `/es${base}`;
}

/** Formats an ISO date ("2026", "2026-12" or "2026-09-11") in the locale's style. */
export function formatDate(locale: Locale, iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  // A year alone ("2026") stays a year: no month or day is implied.
  if (!m) return String(y);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
  return new Intl.DateTimeFormat(HTML_LANG[locale], {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    ...(d ? { day: "numeric" } : {}),
  }).format(date);
}
