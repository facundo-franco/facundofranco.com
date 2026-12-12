"use client";

import { usePathname } from "next/navigation";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_LABEL,
  href,
  type Locale,
} from "@/lib/i18n";

/** Remembers the visitor's choice; middleware.ts reads it on later visits. */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax; secure`;
}

// EN / ES: links to the same page in each language. Plain <a> on purpose:
// the two languages have separate root layouts, so switching is a full load,
// and the cookie is set before it starts. The current section (#hash) is kept.
export default function LanguageSwitcher({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() || "/";

  return (
    <div className={`lang-switch${className ? ` ${className}` : ""}`} role="group" aria-label={label}>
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
              href={href(l, pathname)}
              hrefLang={l}
              lang={l}
              aria-current={current ? "true" : undefined}
              aria-label={LOCALE_LABEL[l].name}
              onClick={(e) => {
                rememberLocale(l);
                if (current) return;
                const hash = window.location.hash;
                if (hash) {
                  e.preventDefault();
                  window.location.assign(href(l, pathname) + hash);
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
