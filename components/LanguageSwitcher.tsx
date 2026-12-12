"use client";

import { usePathname } from "next/navigation";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_DISMISSED,
  LOCALE_LABEL,
  href,
  type Locale,
} from "@/lib/i18n";

function setLangCookie(value: string) {
  document.cookie = `${LOCALE_COOKIE}=${value}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax; secure`;
}

/** Remembers the visitor's choice; middleware.ts reads it on later visits. */
export function rememberLocale(locale: Locale) {
  setLangCookie(locale);
}

/** Remembers that the language prompt was closed, without choosing a language. */
export function rememberDismissal() {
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

// EN / ES in the footer: links to the same page in each language. Plain <a> on
// purpose: the two languages have separate root layouts, so switching is a full
// load, and the cookie is set before it starts.
export default function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || "/";

  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {LOCALES.map((l, i) => {
        const current = l === locale;
        return (
          <span key={l} className="lang-switch-item">
            {i > 0 ? (
              <span className="lang-switch-sep" aria-hidden="true">
                /
              </span>
            ) : null}
            <a
              href={localeHref(l, pathname)}
              hrefLang={l}
              lang={l}
              aria-current={current ? "true" : undefined}
              aria-label={LOCALE_LABEL[l].name}
              onClick={(e) => {
                rememberLocale(l);
                if (current) return;
                if (window.location.hash) {
                  e.preventDefault();
                  goToLocale(l, pathname);
                }
              }}
            >
              {LOCALE_LABEL[l].short}
            </a>
          </span>
        );
      })}
    </div>
  );
}
