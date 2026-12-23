import type { CSSProperties } from "react";
import { ROLE_L } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { home } from "@/i18n/home";
import { cta } from "@/i18n/cta";
import Cta from "./Cta";
import Portrait from "./Portrait";

// Above-the-fold: CSS entrance (reveal-load), not JS reveal, so the LCP text
// paints immediately.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Hero({ locale }: { locale: Locale }) {
  const t = home[locale].hero;
  return (
    <section className="hero" id="top">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow reveal-load">{ROLE_L[locale]}</p>

          {/* The space before <br> keeps the accessible name "Facundo Franco." */}
          <h1 className="reveal-load" style={d(40)}>
            Facundo <br />
            Franco.
          </h1>

          <p className="hero-description reveal-load" style={d(80)}>
            {t.before}
            <strong>ScoutHalo</strong>
            {t.after}
          </p>

          <div className="hero-actions reveal-load" style={d(160)}>
            <Cta href="#building" variant="primary">
              {t.primary}
            </Cta>
            <Cta href="#contact" variant="secondary">
              {cta[locale].contact}
            </Cta>
          </div>
        </div>

        <Portrait priority delay={120} alt={`Facundo Franco, ${ROLE_L[locale]}`} />
      </div>
    </section>
  );
}
