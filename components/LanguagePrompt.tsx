"use client";

import { IconX } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALES, LOCALE_COOKIE, LOCALE_DISMISSED, LOCALE_LABEL, type Locale } from "@/lib/i18n";
import { chosenLocale, rememberDismissal, rememberLocale, switchLocale } from "./LanguageSwitcher";

// First visit: a compact card offering English or Español, bottom-right on
// desktop and across the bottom on phones. Choosing remembers the language for
// a year and the prompt never returns. Closing it only quiets it for this
// browser session. The footer switcher stays available for later changes.
const LABEL = "Language · Idioma";
const CLOSE: Record<Locale, string> = { en: "Close", es: "Cerrar" };

function closedThisSession() {
  return document.cookie.split("; ").includes(`${LOCALE_COOKIE}=${LOCALE_DISMISSED}`);
}

export default function LanguagePrompt({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (chosenLocale() || closedThisSession()) return;
    // A beat after load, so it lands after the hero rather than with it.
    const t = window.setTimeout(() => setShow(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  function dismiss() {
    rememberDismissal();
    setShow(false);
  }

  if (!show) return null;

  return (
    <aside
      className="lang-prompt"
      aria-label={LABEL}
      // Escape closes it only when focus is inside, so closing the mobile
      // menu (or anything else) with Escape doesn't dismiss it by accident.
      onKeyDown={(e) => {
        if (e.key === "Escape") dismiss();
      }}
    >
      <div className="lang-prompt-head">
        <p className="lang-prompt-label">{LABEL}</p>
        <button type="button" className="lang-prompt-close" aria-label={CLOSE[locale]} onClick={dismiss}>
          <IconX size={16} stroke={1.5} aria-hidden />
        </button>
      </div>
      <div className="lang-prompt-options">
        {LOCALES.map((l) => {
          const current = l === locale;
          return (
            <button
              key={l}
              type="button"
              lang={l}
              className="lang-prompt-option"
              aria-pressed={current}
              onClick={() => {
                if (current) {
                  rememberLocale(l);
                  setShow(false);
                } else {
                  switchLocale(l, pathname);
                }
              }}
            >
              {LOCALE_LABEL[l].name}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
