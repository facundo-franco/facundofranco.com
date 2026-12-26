import type { Metadata } from "next";
import type { ComponentType, CSSProperties } from "react";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { IconBrandInstagram, IconBrandLinkedin, IconBrandX, IconWorld } from "@tabler/icons-react";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { KyronMark, TwoHandsMark } from "@/components/EngineeringVisuals";
import { pageMetadata } from "@/lib/metadata";
import { engineeringGraph } from "@/lib/schema";
import { AGENT_OPERATOR_POSTS, AGENT_OPERATOR_SOCIALS, AGENT_OPERATOR_THESIS_URL, AGENT_OPERATOR_URL, KYRON_URL, MARTEL_URL, SCOUTHALO_TAGLINE_L, SCOUTHALO_URL, SELLA_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { engineering } from "@/i18n/engineering";

// All copy, in both languages, is in i18n/engineering.tsx. The page is
// product-led: ScoutHalo first and largest, then KYRON ONE, Sella, one section
// on how they are built, and Agent Operator, the initiative that studies it.

// Fraunces, Agent Operator's display face, for its tagline only: the light
// 144pt cut agentoperator.io uses, subset to Latin. OFL-licensed.
const fraunces = localFont({
  src: [
    { path: "../styles/fonts/fraunces-display-normal.woff2", weight: "300", style: "normal" },
    { path: "../styles/fonts/fraunces-display-italic.woff2", weight: "300", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: engineering[locale].meta.title,
    description: engineering[locale].meta.description,
    path: "/engineering",
  });

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// Attribution the map tiles and data require wherever the map is shown.
const MAP_CREDIT = "Map © MapTiler © OpenStreetMap contributors";

// Agent Operator's channels use the footer's icons.
const AO_ICONS: Record<string, ComponentType<{ size?: number; stroke?: number; "aria-hidden"?: boolean }>> = {
  LinkedIn: IconBrandLinkedin,
  X: IconBrandX,
  Instagram: IconBrandInstagram,
};

function Facts({ rows }: { rows: { term: string; detail: string }[] }) {
  return (
    <dl className="eng-facts">
      {rows.map((r) => (
        <div key={r.term}>
          <dt>{r.term}</dt>
          <dd>{r.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function EngineeringPage({ locale }: { locale: Locale }) {
  const t = engineering[locale];
  const sh = t.scouthalo;
  const ao = t.agentOperator;
  // The website, then the profiles in their fixed order: LinkedIn before X.
  const aoLinks = [{ label: ao.website, handle: "agentoperator.io", href: AGENT_OPERATOR_URL }, ...AGENT_OPERATOR_SOCIALS];
  const thesisPosts = [
    { name: ao.posts.linkedin, url: AGENT_OPERATOR_POSTS.linkedin },
    { name: ao.posts.x, url: AGENT_OPERATOR_POSTS.x },
  ].filter((p): p is { name: string; url: string } => p.url !== null);

  return (
    <main id="main" className="eng">
      <JsonLd data={engineeringGraph({ name: t.meta.title, description: t.meta.description, locale })} />

      <header className="eng-hero">
        <div className="container">
          <p className="eyebrow reveal-load">{t.hero.eyebrow}</p>
          <h1 className="eng-hero-title reveal-load" style={d(80)}>
            {t.hero.title[0]}
            <span className="eng-accent">{t.hero.title[1]}</span>
            {t.hero.title[2]}
          </h1>
          <div className="eng-hero-foot reveal-load" style={d(160)}>
            <p className="eng-hero-intro">{t.hero.intro}</p>
            <nav className="eng-index" aria-label={t.hero.indexLabel}>
              <ul>
                {t.hero.index.map(([anchor, label]) => (
                  <li key={anchor}>
                    <a href={anchor}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* ScoutHalo: the flagship */}
      <section className="eng-flagship" id="building-scouthalo" aria-labelledby="scouthalo-title">
        <div className="container">
          <Reveal className="eng-flagship-head">
            <div>
              <p className="eyebrow">{sh.eyebrow}</p>
              <h2 className="eng-flagship-title" id="scouthalo-title">
                <span className="showcase-mark" aria-hidden="true">
                  <Image src="/images/scouthalo-mark.webp" alt="" width={1254} height={1254} sizes="96px" />
                </span>
                ScoutHalo
              </h2>
              <p className="eng-tagline">{SCOUTHALO_TAGLINE_L[locale]}</p>
            </div>
            <div className="eng-flagship-intro">
              <p className="eng-lead">{sh.lead}</p>
              <div className="cta-row">
                <a href={SCOUTHALO_URL} target="_blank" rel="noopener noreferrer" className="button button-primary">
                  {sh.visit}
                </a>
                <Link href={href(locale, "/building-scouthalo")} className="cta-link cta-link-quiet">
                  {sh.story}
                </Link>
              </div>
              <p className="eng-stage">{sh.stage}</p>
            </div>
          </Reveal>

          {/* The app itself. Phones get the map alone, which stays legible small. */}
          <Reveal className="eng-overview">
            <figure className="eng-capture">
              <div className="eng-capture-frame">
                <picture>
                  <source
                    media="(min-width: 721px)"
                    srcSet="/images/scouthalo-search-3d-dubai.webp"
                    width={1364}
                    height={692}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/scouthalo-search-3d-dubai-map.webp"
                    width={720}
                    height={507}
                    alt={sh.capture.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <figcaption className="eng-caption">
                <span>
                  {sh.capture.caption} <span className="eng-wide-only">{sh.capture.captionWide}</span>
                </span>
                <span>{MAP_CREDIT}</span>
              </figcaption>
            </figure>
            <div className="eng-anchor" id="metrics">
              <dl className="eng-proof">
                {sh.proof.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="eng-caption">{sh.proofNote}</p>
            </div>
          </Reveal>

          <Reveal className="eng-systems eng-anchor" id="systems">
            <h3 className="eng-h3">{sh.systems.title}</h3>
            <ul className="eng-items">
              {sh.systems.items.map((s) => (
                <li key={s.title}>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="eng-architecture eng-anchor" id="stack">
            <h3 className="eng-h3">{sh.architecture.title}</h3>
            <Facts rows={sh.architecture.rows} />
          </Reveal>
        </div>
      </section>

      {/* KYRON ONE: its own monochrome identity, as on kyron.one */}
      <section className="eng-kyron" id="kyron" aria-labelledby="kyron-title">
        {/* A still of the illustration that opens kyron.one; decorative. */}
        <div className="eng-kyron-paths" aria-hidden="true">
          <Image src="/images/kyron-one-paths.webp" alt="" fill sizes="(max-width: 720px) 200vw, 100vw" />
        </div>
        <div className="container">
          <Reveal className="eng-kyron-head">
            <div>
              <p className="eng-kyron-label">{t.kyron.eyebrow}</p>
              <h2 className="eng-kyron-wordmark" id="kyron-title">
                <KyronMark />
                <span>
                  KYRON <span>ONE</span>
                </span>
              </h2>
            </div>
            <div>
              <p className="eng-kyron-title">{t.kyron.title}</p>
              <p className="eng-kyron-lead">{t.kyron.lead}</p>
            </div>
          </Reveal>

          <Reveal as="figure" className="eng-kyron-lab">
            <picture>
              <source
                media="(min-width: 721px)"
                srcSet="/images/kyron-one-forecast-lab.webp"
                width={1848}
                height={927}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/kyron-one-forecast-lab-mobile.webp"
                width={700}
                height={840}
                alt={t.kyron.alt}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>{t.kyron.caption}</figcaption>
          </Reveal>

          <Reveal>
            <ul className="eng-kyron-items">
              {t.kyron.items.map((i) => (
                <li key={i.title}>
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                </li>
              ))}
            </ul>
            <div className="eng-kyron-foot">
              <p>
                <span>{t.kyron.status[0]}</span> {t.kyron.status[1]}
              </p>
              <a href={KYRON_URL} target="_blank" rel="noopener" className="eng-kyron-cta">
                {t.kyron.visit}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sella */}
      <section className="eng-section" id="sella" aria-labelledby="sella-title">
        <Reveal className="container eng-sella">
          <div>
            <p className="eyebrow">{t.sella.eyebrow}</p>
            <h2 className="eng-h2" id="sella-title">
              Sella
            </h2>
            <p className="eng-sella-headline">{t.sella.headline}</p>
            <p className="eng-text">{t.sella.text}</p>
            <Facts rows={t.sella.facts.map(([term, detail]) => ({ term, detail }))} />
            <div className="cta-row">
              <a href={SELLA_URL} target="_blank" rel="noopener noreferrer" className="cta-link">
                {t.sella.visit}
              </a>
            </div>
          </div>
          <div className="eng-sella-shot">
            <Image
              src={`/images/sella-demo-${locale}.webp`}
              alt={t.sella.alt}
              width={880}
              height={960}
              sizes="(max-width: 940px) 340px, 400px"
            />
          </div>
        </Reveal>
      </section>

      {/* How they are built */}
      <section className="eng-section" id="ai-native" aria-labelledby="ai-title">
        <div className="container">
          <Reveal className="eng-method-head">
            <div>
              <p className="eyebrow">{t.method.eyebrow}</p>
              <h2 className="eng-h2" id="ai-title">
                {t.method.title}
              </h2>
            </div>
            <p className="eng-text">{t.method.lead}</p>
          </Reveal>

          <Reveal as="ol" className="eng-workflow" aria-label={t.method.workflowLabel}>
            {t.method.workflow.map((w) => (
              <li key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </Reveal>

          <Reveal className="eng-foundation">
            <h3 id="foundation" className="eng-h4 eng-anchor">
              {t.method.foundation.title}
            </h3>
            <div>
              {t.method.foundation.body.map((p) => (
                <p key={p} className="eng-text">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <p className="eng-also eng-anchor" id="martel">
            <span>{t.method.martel.label}</span>
            <a href={MARTEL_URL} target="_blank" rel="noopener">
              {t.method.martel.visit}
            </a>
            <span>{t.method.martel.text}</span>
          </p>
        </div>
      </section>

      {/* Agent Operator: the brand's own dark palette, mark and illustrations,
          as on agentoperator.io. An introduction; the substance lives there. */}
      <section className={`eng-ao ${fraunces.variable}`} id="agent-operator" aria-labelledby="ao-title">
        <div className="container">
          <Reveal className="eng-ao-head">
            <div>
              <p className="eng-ao-label">{ao.eyebrow}</p>
              <h2 className="eng-ao-wordmark" id="ao-title">
                <TwoHandsMark />
                Agent Operator
              </h2>
              <p className="eng-ao-tagline">
                {ao.tagline[0]}
                <em>{ao.tagline[1]}</em>
                {ao.tagline[2]}
              </p>
              <p className="eng-ao-lead">{ao.lead}</p>
              <div className="cta-row">
                <a href={AGENT_OPERATOR_URL} hrefLang="en" target="_blank" rel="noopener" className="eng-ao-cta">
                  {ao.visit}
                </a>
                <a href={AGENT_OPERATOR_THESIS_URL} hrefLang="en" target="_blank" rel="noopener" className="eng-ao-link">
                  {ao.read}
                </a>
              </div>
            </div>
            {/* The plates crop only the artwork's empty ivory margin, so each
                image is laid out wider than its frame: sizes accounts for it. */}
            <div className="eng-ao-plate eng-ao-plate-loop">
              <Image
                src="/images/agent-operator-workflow.webp"
                alt={ao.alt}
                width={1600}
                height={900}
                quality={90}
                sizes="(max-width: 720px) 190vw, (max-width: 940px) 100vw, (max-width: 1350px) 92vw, 1200px"
              />
            </div>
          </Reveal>

          <Reveal as="ul" className="eng-ao-pillars" aria-label={ao.pillarsLabel}>
            {ao.pillars.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="eng-ao-status">{p.status}</p>
              </li>
            ))}
          </Reveal>

          <Reveal className="eng-ao-origin eng-anchor" id="agent-operator-thesis">
            <div className="eng-ao-plate eng-ao-plate-evolution">
              <Image
                src="/images/agent-operator-evolution.webp"
                alt={ao.origin.alt}
                width={1600}
                height={900}
                quality={90}
                sizes="(max-width: 940px) 100vw, (max-width: 1350px) 54vw, 720px"
              />
            </div>
            <div>
              <h3 className="eng-h3">{ao.origin.title}</h3>
              <p className="eng-ao-text">{ao.origin.text}</p>
              <dl className="eng-facts">
                {ao.origin.timeline.map(([when, what], i) => (
                  <div key={when}>
                    <dt>{when}</dt>
                    <dd>
                      {what}
                      {i === ao.origin.timeline.length - 1 && (
                        <>
                          {" "}
                          <Link href={href(locale, "/media#datacamp-ai-agent-operator")}>{ao.origin.talk}</Link>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>{ao.thesis.label}</dt>
                  <dd>
                    {ao.thesis.intro}{" "}
                    <a href={AGENT_OPERATOR_THESIS_URL} hrefLang="en" target="_blank" rel="noopener">
                      {ao.thesis.title}
                    </a>
                  </dd>
                </div>
              </dl>
              {thesisPosts.length > 0 && (
                <p className="eng-ao-posts">
                  <span>{ao.posts.label}</span>
                  {thesisPosts.map((p) => (
                    <a key={p.url} href={p.url} target="_blank" rel="noopener">
                      {p.name}
                    </a>
                  ))}
                </p>
              )}
            </div>
          </Reveal>

          <nav className="eng-ao-channels" aria-label={ao.linksLabel}>
            <ul>
              {aoLinks.map(({ label, handle, href }) => {
                const Icon = AO_ICONS[label] ?? IconWorld;
                return (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener">
                      <Icon size={20} stroke={1.5} aria-hidden />
                      <span>
                        {label}
                        <span>{handle}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>

      <section className="eng-closing" aria-labelledby="closing-title">
        <Reveal className="container">
          <h2 className="eng-closing-title" id="closing-title">
            {t.closing.title}
          </h2>
          <p className="eng-closing-text">{t.closing.text}</p>
          <div className="hero-actions">
            <a href={SCOUTHALO_URL} target="_blank" rel="noopener noreferrer" className="button button-primary">
              {t.closing.explore}
            </a>
            <Link href={href(locale, "/#contact")} className="button button-secondary">
              {t.closing.connect}
            </Link>
          </div>
          <nav className="eng-closing-links" aria-label={t.closing.related}>
            <Link href={href(locale, "/about")} className="cta-link cta-link-quiet">
              {t.closing.about}
            </Link>
            <Link href={href(locale, "/building-scouthalo")} className="cta-link cta-link-quiet">
              {t.closing.story}
            </Link>
            <Link href={href(locale, "/now")} className="cta-link cta-link-quiet">
              {t.closing.now}
            </Link>
          </nav>
        </Reveal>
      </section>
    </main>
  );
}
