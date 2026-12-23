import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Cta from "@/components/Cta";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, NOW_UPDATED, SCOUTHALO_URL, mailto } from "@/lib/site";
import { formatDate, href, type Locale } from "@/lib/i18n";
import { common } from "@/i18n/common";
import { cta } from "@/i18n/cta";
import { now } from "@/i18n/now";

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: now[locale].meta.title,
    description: now[locale].meta.description,
    path: "/now",
  });

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// One current priority: number, name, then a short first-person note.
function Priority({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal as="section" className="profile-chapter" id={id}>
      <p className="eyebrow">{index}</p>
      <h2 className="profile-heading">{title}</h2>
      <div className="profile-body">{children}</div>
    </Reveal>
  );
}

export default function NowPage({ locale }: { locale: Locale }) {
  const t = now[locale];

  return (
    <main id="main" className="profile">
      <div className="profile-container">
        <header className="profile-hero">
          <p className="eyebrow reveal-load">{t.eyebrow}</p>
          <h1 className="profile-title reveal-load" style={d(80)}>
            {t.title}
          </h1>
          <p className="now-page-updated reveal-load" style={d(120)}>
            {common[locale].lastUpdated} · {formatDate(locale, NOW_UPDATED)}
          </p>
          <p className="profile-intro reveal-load" style={d(180)}>
            {t.intro}
          </p>
          <ol className="now-index reveal-load" style={d(240)} aria-label={t.indexLabel}>
            {t.priorities.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>{p.index}</a>
              </li>
            ))}
          </ol>
        </header>

        <Reveal as="section" className="glance">
          <p className="eyebrow">{t.statusLabel}</p>
          <dl className="glance-list">
            {t.status.map((g) => (
              <div key={g.term}>
                <dt>{g.term}</dt>
                <dd>{g.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {t.priorities.map((p) => (
          <Priority key={p.id} id={p.id} index={p.index} title={p.title}>
            {p.body}
            {p.id === "team" ? (
              <>
                <ul className="role-list">
                  {t.roles.map((r) => (
                    <li key={r.title}>
                      <p className="role-title">{r.title}</p>
                      <p className="role-focus">{r.focus}</p>
                    </li>
                  ))}
                </ul>

                <dl className="role-terms">
                  {[t.roleTerms.where, t.roleTerms.status].map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>

                {t.teamAfter}
                <p className="role-cta">
                  <a href={mailto("Founding team, ScoutHalo")}>{EMAIL}</a>
                </p>
              </>
            ) : null}
          </Priority>
        ))}

        <Reveal as="aside" className="profile-next">
          <p className="eyebrow">{t.next.eyebrow}</p>
          <h2 className="profile-heading">{t.next.title}</h2>
          <p className="profile-next-text">{t.next.text}</p>
          <div className="cta-row">
            <Cta href={SCOUTHALO_URL} variant="primary">
              {cta[locale].scouthalo}
            </Cta>
            <Cta href={href(locale, "/#contact")} variant="secondary">
              {cta[locale].contact}
            </Cta>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
