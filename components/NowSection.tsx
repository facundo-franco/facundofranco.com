import { NOW_UPDATED } from "@/lib/site";
import { formatDate, href, type Locale } from "@/lib/i18n";
import { common } from "@/i18n/common";
import { home } from "@/i18n/home";
import { cta } from "@/i18n/cta";
import Cta from "./Cta";
import SectionHeader from "./SectionHeader";

// Current priorities in four lines; the detail lives on /now. Copy in i18n/home.ts.
export default function NowSection({ locale }: { locale: Locale }) {
  const t = home[locale].now;
  return (
    <section className="section section-compact now" id="now" aria-labelledby="now-title">
      <div className="container">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} titleId="now-title">
          <p className="now-updated">
            {common[locale].lastUpdated} · {formatDate(locale, NOW_UPDATED)}
          </p>
          <p className="now-lead-text">
            {t.lead}
          </p>

          <ol className="now-roadmap">
            {t.priorities.map((p) => (
              <li key={p.index} className="now-step">
                <p className="now-step-head">
                  <span className="now-step-index">{p.index}</span>
                  {p.label}
                </p>
                <p className="now-step-value">{p.value}</p>
              </li>
            ))}
          </ol>

          <div className="cta-row">
            <Cta href={href(locale, "/now")} variant="tertiary">
              {cta[locale].now}
            </Cta>
          </div>
        </SectionHeader>
      </div>
    </section>
  );
}
