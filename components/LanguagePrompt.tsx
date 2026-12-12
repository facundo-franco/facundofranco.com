"use client";

import { IconX } from "@tabler/icons-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALES, LOCALE_COOKIE, LOCALE_LABEL, type Locale } from "@/lib/i18n";
import { goToLocale, rememberDismissal, rememberLocale } from "./LanguageSwitcher";

// First visit only: a small card in the corner offering English or Español.
// Picking either, or closing it, sets the lang cookie, so it never returns.
// The footer switcher stays available for later changes.
const LABEL = "Language · Idioma";
const CLOSE: Record<Locale, string> = { en: "Close", es: "Cerrar" };

export default function LanguagePrompt({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const [show, setShow] = useState(false);

  useEffect(() => {
    const decided = document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`));
    if (decided) return;
    // After the page has settled, so it never competes with the hero.
    const t = window.setTimeout(() => setShow(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      rememberDismissal();
      setShow(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  function dismiss() {
    rememberDismissal();
    setShow(false);
  }

  if (!show) return null;

  return (
    <aside className="lang-prompt" aria-label={LABEL}>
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
                rememberLocale(l);
                if (current) setShow(false);
                else goToLocale(l, pathname);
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
