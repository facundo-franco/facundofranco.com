"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_COOKIE, href } from "@/lib/i18n";
import { rememberLocale } from "./LanguageSwitcher";

// Shown only on English pages, and only to visitors whose browser prefers
// Spanish and who haven't chosen a language yet. Written in Spanish, since
// that's who sees it. Either button remembers the choice, so it appears once.
const COPY = {
  text: "Este sitio también está disponible en español.",
  action: "Ver en español",
  dismiss: "Seguir en inglés",
  label: "Idioma",
};

export default function LanguageSuggestion() {
  const pathname = usePathname() || "/";
  const [show, setShow] = useState(false);

  useEffect(() => {
    const chosen = document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`));
    if (chosen) return;
    const preferred = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();
    if (!preferred.startsWith("es")) return;
    // After the page has settled, so it never competes with the hero.
    const t = window.setTimeout(() => setShow(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <aside className="lang-suggest" lang="es" aria-label={COPY.label}>
      <p className="lang-suggest-text">{COPY.text}</p>
      <div className="lang-suggest-actions">
        <a
          href={href("es", pathname)}
          hrefLang="es"
          className="lang-suggest-go"
          onClick={(e) => {
            rememberLocale("es");
            const hash = window.location.hash;
            if (hash) {
              e.preventDefault();
              window.location.assign(href("es", pathname) + hash);
            }
          }}
        >
          {COPY.action} →
        </a>
        <button
          type="button"
          className="lang-suggest-dismiss"
          onClick={() => {
            rememberLocale("en");
            setShow(false);
          }}
        >
          {COPY.dismiss}
        </button>
      </div>
    </aside>
  );
}
