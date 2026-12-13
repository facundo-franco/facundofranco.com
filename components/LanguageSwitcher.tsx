"use client";

import { IconWorld } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_DISMISSED,
  LOCALE_LABEL,
  href,
  isLocale,
  type Locale,
} from "@/lib/i18n";

function setLangCookie(value: string, maxAge?: number) {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  const age = maxAge ? `; max-age=${maxAge}` : "";
  document.cookie = `${LOCALE_COOKIE}=${value}; path=/${age}; samesite=lax${secure}`;
}

/** The chosen language, if the visitor has picked one (not just closed the prompt). */
export function chosenLocale(): Locale | null {
  const value = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${LOCALE_COOKIE}=`))
    ?.slice(LOCALE_COOKIE.length + 1);
  return isLocale(value) ? value : null;
}

/**
 * Remembers the visitor's choice; middleware.ts reads it on later visits.
 * Set here for an instant switch, then again by the server (app/api/lang) so
 * Safari keeps it for the full year instead of capping it at seven days.
 */
export function rememberLocale(locale: Locale): Promise<void> {
  setLangCookie(locale, LOCALE_COOKIE_MAX_AGE);
  const saved = fetch("/api/lang", { method: "POST", body: locale, keepalive: true })
    .then(() => {})
    .catch(() => {});
  // Never hold a click for long: the browser cookie already does the job.
  return Promise.race([saved, new Promise<void>((r) => window.setTimeout(r, 500))]);
}

/**
 * The prompt was closed without choosing: quiet for the rest of this browser
 * session only, so it asks again on a later visit until a language is picked.
 */
export function rememberDismissal() {
  if (chosenLocale()) return;
  setLangCookie(LOCALE_DISMISSED);
}

/** The same page in another language. Articles are English only: Spanish goes home. */
export function localeHref(locale: Locale, pathname: string): string {
  if (locale === "es" && pathname.startsWith("/writing/")) return href("es", "/");
  return href(locale, pathname);
}

/** Full load into the other language (separate root layouts), keeping the #section. */
export function goToLocale(locale: Locale, pathname: string) {
  window.location.assign(localeHref(locale, pathname) + window.location.hash);
}

/** Remembers the language, then loads the page in it. */
export async function switchLocale(locale: Locale, pathname: string) {
  await rememberLocale(locale);
  goToLocale(locale, pathname);
}

// English / Español in the footer: links to the same page in each language.
// Plain <a> on purpose: the two languages have separate root layouts, so
// switching is a full load, and the cookie is set before it starts.
export default function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || "/";

  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <IconWorld className="lang-switch-icon" size={16} stroke={1.5} aria-hidden />
      {LOCALES.map((l) => {
        const current = l === locale;
        return (
          <a
            key={l}
            href={localeHref(l, pathname)}
            hrefLang={l}
            lang={l}
            aria-current={current ? "true" : undefined}
            onClick={(e) => {
              if (current) {
                rememberLocale(l);
                return;
              }
              // Without JS the plain link still works; with it, store the
              // choice server-side first, and keep any #section.
              e.preventDefault();
              switchLocale(l, pathname);
            }}
          >
            {LOCALE_LABEL[l].name}
          </a>
        );
      })}
    </div>
  );
}
