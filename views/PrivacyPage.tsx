import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL } from "@/lib/site";
import { formatDate, type Locale } from "@/lib/i18n";
import { common } from "@/i18n/common";
import { privacy } from "@/i18n/privacy";

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: privacy[locale].meta.title,
    description: privacy[locale].meta.description,
    path: "/privacy",
  });

// Update (year-month) whenever the site's handling of data changes.
const LAST_UPDATED = "2026-12";

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// One policy topic: number, plain heading, short answer.
function Section({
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
    <Reveal as="section" className="legal-section" id={id}>
      <p className="eyebrow">{index}</p>
      <h2 className="legal-heading">{title}</h2>
      <div className="legal-body">{children}</div>
    </Reveal>
  );
}

const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const t = privacy[locale];

  return (
    <main id="main" className="profile">
      <div className="profile-container">
        <header className="profile-hero">
          <p className="eyebrow reveal-load">{t.eyebrow}</p>
          <h1 className="profile-title reveal-load" style={d(80)}>
            {t.title}
          </h1>
          <p className="now-page-updated reveal-load" style={d(120)}>
            {common[locale].lastUpdated} · {formatDate(locale, LAST_UPDATED)}
          </p>
          <p className="profile-intro reveal-load" style={d(180)}>
            {t.intro}
          </p>
        </header>

        {t.sections(mail).map((s) => (
          <Section key={s.id} id={s.id} index={s.index} title={s.title}>
            {s.body}
          </Section>
        ))}
      </div>
    </main>
  );
}
