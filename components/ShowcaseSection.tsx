import Image from "next/image";
import Link from "next/link";
import { SCOUTHALO_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { home } from "@/i18n/home";
import SectionHeader from "./SectionHeader";
import ShowcaseVideo from "./ShowcaseVideo";

// The product, presented editorially: the London product preview video beside
// what ScoutHalo does and who it's for.
export default function ShowcaseSection({ locale }: { locale: Locale }) {
  const t = home[locale].showcase;
  return (
    <section className="section showcase" id="building" aria-labelledby="showcase-title">
      <div className="container">
        <SectionHeader
          eyebrow={t.eyebrow}
          titleId="showcase-title"
          titleClassName="showcase-title"
          title={
            <>
              <span className="showcase-mark" aria-hidden="true">
                <Image src="/images/scouthalo-mark.webp" alt="" width={1254} height={1254} sizes="64px" />
              </span>
              ScoutHalo.
            </>
          }
        >
          <p className="showcase-lead">
            {t.lead}
          </p>
        </SectionHeader>

        <div className="showcase-body">
          <figure className="showcase-stage">
            <p className="showcase-preview-tag">{t.previewTag}</p>
            <ShowcaseVideo
              sources={[
                { src: "/videos/scouthalo-london-gardens.webm", type: "video/webm" },
                { src: "/videos/scouthalo-london-gardens.mp4", type: "video/mp4" },
              ]}
              poster="/videos/scouthalo-london-gardens-poster.webp"
              label={t.videoLabel}
              locale={locale}
            />
            <figcaption className="showcase-caption">
              {t.caption}
            </figcaption>
          </figure>

          <div className="showcase-details">
            <ol className="showcase-capabilities">
              {t.capabilities.map((c, i) => (
                <li key={c.title}>
                  <p className="showcase-capability-head">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {c.title}
                  </p>
                  <p className="showcase-capability-text">{c.text}</p>
                </li>
              ))}
            </ol>

            <dl className="showcase-status">
              <div>
                <dt>{t.today}</dt>
                <dd>{t.todayText}</dd>
              </div>
              <div>
                <dt>{t.ambition}</dt>
                <dd>{t.ambitionText}</dd>
              </div>
            </dl>

            <aside className="showcase-eng" aria-labelledby="showcase-eng-title">
              <p className="showcase-eng-label">{t.engLabel}</p>
              <h3 className="showcase-eng-title" id="showcase-eng-title">
                {t.engTitle}
              </h3>
              <p className="showcase-eng-text">
                {t.engText}
              </p>
              <dl className="showcase-eng-metrics">
                {t.engEvidence.map((m) => (
                  <div key={m.value} className={`is-${m.tone}`}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="showcase-eng-note">
                {t.engNote}
              </p>
              <Link href={href(locale, "/engineering")} className="cta-link showcase-eng-cta">
                {t.engCta}
              </Link>
            </aside>

            <div className="cta-row">
              <a href={SCOUTHALO_URL} target="_blank" rel="noopener noreferrer" className="cta-link">
                {t.visit}
              </a>
              <Link href={href(locale, "/building-scouthalo")} className="cta-link cta-link-quiet">
                {t.howItStarted}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
