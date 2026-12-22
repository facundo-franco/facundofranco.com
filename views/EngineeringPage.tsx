import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import { HeroDiagram, LandmarkDiagram } from "@/components/EngineeringVisuals";
import { pageMetadata } from "@/lib/metadata";
import { engineeringGraph } from "@/lib/schema";
import { AGENT_OPERATOR_URL, KYRON_URL, MARTEL_URL, SCOUTHALO_URL, SELLA_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { engineering } from "@/i18n/engineering";

// All copy, in both languages, is in i18n/engineering.tsx. This file holds the
// layout and what isn't language: bar positions, tones and link targets.

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: engineering[locale].meta.title,
    description: engineering[locale].meta.description,
    path: "/engineering",
  });

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// Capabilities over time, on a shared 2022–2027 axis (0 = Jan 2022,
// 1 = Jan 2027). E-commerce uses the dates the site already states: from
// around 2024, for about a year and a half. Periods overlap on purpose. Same
// order as progression.path in the copy. All periods are approximate.
const PATH: {
  /** Omitted when the period's dates aren't confirmed: the row then shows no bar. */
  start?: number;
  end?: number;
  /** ScoutHalo: the one bar in the accent colour. */
  current?: boolean;
  ongoing?: boolean;
  link?: string;
}[] = [
  { start: 0, end: 0.6 },
  { link: "/about#operating" },
  { start: 0.6, end: 0.8 },
  { start: 0.8333, end: 0.9, link: "#sella" },
  { start: 0.85, end: 0.95, current: true, ongoing: true, link: "#building-scouthalo" },
];

const AXIS = ["2022", "2023", "2024", "2025", "2026"] as const;

// Independent projects, shown after the Agent Operator thesis.
const PROJECTS = [
  ["martel", MARTEL_URL],
  ["kyron", KYRON_URL],
] as const;

// Secondary evaluation results, beside the headline 37/37.
const EVAL = [
  ["88%", "recall"],
  ["82%", "multilingual"],
  ["0", "misreads"],
] as const;

// From the Sella-AI and sella-agent repositories: an OpenAI model in the
// March–April version, Anthropic Claude in the June backend.
const SELLA_STACK = ["JavaScript", "Node.js", "Express", "OpenAI API", "Anthropic Claude"] as const;

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

// Copy on the left, an optional supporting visual on the right. Stacks on
// narrow screens, the visual after the copy.
function Split({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className={`eng-split${aside ? "" : " eng-split-solo"}`}>
      <div className="eng-split-copy">{children}</div>
      {aside ? <div className="eng-split-aside">{aside}</div> : null}
    </div>
  );
}

// Label and text rows: the page's one table-like pattern, for facts, groups
// of figures and lists of technologies.
function Facts({ rows, label }: { rows: { term: ReactNode; detail: ReactNode }[]; label?: string }) {
  return (
    <dl className="eng-facts" aria-label={label}>
      {rows.map((r, i) => (
        <div key={i}>
          <dt>{r.term}</dt>
          <dd>{r.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

// A numbered list read as text: index, short title, detail.
function Steps({
  items,
  label,
}: {
  items: { title: ReactNode; detail?: ReactNode }[];
  label?: string;
}) {
  return (
    <ol className="eng-steps" aria-label={label}>
      {items.map((s, i) => (
        <li key={i}>
          <span className="eng-steps-index" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="eng-steps-title">{s.title}</span>
          {s.detail ? <span className="eng-steps-detail">{s.detail}</span> : null}
        </li>
      ))}
    </ol>
  );
}

// A figure and what it counts.
function Figure({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <p className="eng-figure">
      <span className="eng-figure-value">{value}</span>
      <span className="eng-figure-label">{label}</span>
    </p>
  );
}

function Why({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="eng-why">
      <span className="eng-why-label">{label}</span>
      {children}
    </p>
  );
}

// One of ScoutHalo's systems: heading and copy left, its visual right.
function System({
  index,
  title,
  children,
  aside,
}: {
  index: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <article className="eng-system">
      <Split aside={aside}>
        <h3 className="eng-system-title">
          <span className="eng-system-index" aria-hidden="true">
            {index}
          </span>
          {title}
        </h3>
        {children}
      </Split>
    </article>
  );
}

const joined = (items: readonly string[]) => items.join(", ");

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function EngineeringPage({ locale }: { locale: Locale }) {
  const t = engineering[locale];
  const why = t.systems.why;

  return (
    <main id="main" className="eng">
      <JsonLd data={engineeringGraph({ name: t.meta.title, description: t.meta.description, locale })} />

      {/* Hero */}
      <header className="eng-hero">
        <div className="container eng-hero-layout">
          <div className="eng-hero-copy">
            <p className="eyebrow reveal-load">{t.hero.eyebrow}</p>
            <h1 className="eng-hero-title reveal-load" style={d(80)}>
              {t.hero.title[0]}
              <span className="eng-accent">{t.hero.title[1]}</span>
              {t.hero.title[2]}
            </h1>
            <p className="eng-hero-intro reveal-load" style={d(160)}>
              {t.hero.intro}
            </p>
          </div>
          <div className="eng-hero-visual reveal-load" style={d(200)}>
            <HeroDiagram labels={t.diagram} />
          </div>
        </div>

        <div className="container">
          <dl className="eng-proof reveal-load" style={d(240)}>
            {t.proof.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>{p.href ? <a href={p.href}>{p.value}</a> : <span>{p.value}</span>}</dd>
              </div>
            ))}
          </dl>

          <nav className="eng-hero-index reveal-load" style={d(280)} aria-label={t.hero.indexLabel}>
            <ol>
              {t.index.map(([anchor, label], i) => (
                <li key={anchor}>
                  <a href={anchor}>
                    <span aria-hidden="true">0{i + 1}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      {/* 01 · Foundation */}
      <section className="section eng-section" id="foundation" aria-labelledby="foundation-title">
        <div className="container">
          <SectionHeader eyebrow={t.foundation.eyebrow} title={t.foundation.title} titleId="foundation-title">
            <div>
              <Split
                aside={
                  <>
                    <Figure value="~20" label={t.foundation.bigCaption} />
                    <ul className="eng-inline" aria-label={t.foundation.habitsLabel}>
                      {t.foundation.habits.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <p className="eng-caption">{t.foundation.figureNote}</p>
                  </>
                }
              >
                <div className="eng-prose">
                  <p className="eng-lead">{t.foundation.lead}</p>
                  {t.foundation.body}
                </div>
              </Split>
            </div>

            <div className="eng-block">
              <h3 className="eng-label">{t.foundation.studyLabel}</h3>
              <Facts
                rows={t.foundation.study.map((g) => ({ term: g.layer, detail: joined(g.items) }))}
              />
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 02 · Progression */}
      <section className="section eng-section" id="progression" aria-labelledby="progression-title">
        <div className="container">
          <SectionHeader
            eyebrow={t.progression.eyebrow}
            title={t.progression.title} titleId="progression-title"
            intro={t.progression.intro}
          >
            <div className="eng-path-wrap">
              <div className="eng-path-axis" aria-hidden="true">
                <span />
                <div className="eng-path-years">
                  {AXIS.map((y, i) => (
                    <span key={y} style={{ "--s": i / AXIS.length } as CSSProperties}>
                      {y}
                    </span>
                  ))}
                </div>
              </div>
              <ol className="eng-path">
                {t.progression.path.map((row, i) => {
                  const p = PATH[i];
                  return (
                    <li key={row.title} className={`eng-path-row${p.current ? " is-current" : ""}`}>
                      <div className="eng-path-meta">
                        <p className="eng-path-when">{row.when}</p>
                        <h3 className="eng-path-title">{row.title}</h3>
                        <p className="eng-path-text">
                          {row.text}
                          {p.link && row.linkLabel ? (
                            <>
                              {" "}
                              <Link href={href(locale, p.link)}>{row.linkLabel} →</Link>
                            </>
                          ) : null}
                        </p>
                      </div>
                      <div className="eng-path-track" aria-hidden="true">
                        {p.start !== undefined && p.end !== undefined ? (
                          <span
                            className="eng-path-bar"
                            style={{ "--s": p.start, "--e": p.end } as CSSProperties}
                          />
                        ) : null}
                        {p.ongoing ? (
                          <span
                            className="eng-path-ongoing"
                            style={{ "--s": p.end, "--e": 1 } as CSSProperties}
                          />
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="eng-caption">{t.progression.caption}</p>
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 03 · Sella */}
      <section className="section eng-section" id="sella" aria-labelledby="sella-title">
        <div className="container">
          <SectionHeader eyebrow={t.sella.eyebrow} title={t.sella.title} titleId="sella-title">
            <div>
              <Split
                aside={
                  <figure>
                    <Steps
                      label={t.sella.flowLabel}
                      items={t.sella.flow.map((f) => ({
                        title: f.step,
                        detail: f.simulated ? `${f.text} (${t.sella.simulated.toLowerCase()})` : f.text,
                      }))}
                    />
                    <figcaption className="eng-caption">{t.sella.flowCaption}</figcaption>
                  </figure>
                }
              >
                <p className="eng-meta">{t.sella.badge}</p>
                <h3 className="eng-subhead">{t.sella.headline}</h3>
                <div className="eng-prose">{t.sella.body}</div>
                <div className="cta-row">
                  <a href={SELLA_URL} target="_blank" rel="noopener noreferrer" className="cta-link">
                    {t.sella.visit}
                  </a>
                </div>
              </Split>
            </div>

            <div className="eng-block">
              <Facts
                rows={[
                  {
                    term: t.sella.built,
                    detail: (
                      <ul className="eng-list">
                        {t.sella.capabilities.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    ),
                  },
                  { term: t.sella.stackLabel, detail: joined(SELLA_STACK) },
                  {
                    term: t.sella.metricLabel,
                    detail: (
                      <>
                        <strong>
                          3 {t.sella.metricUnit}.
                        </strong>{" "}
                        {t.sella.metricCaption}
                      </>
                    ),
                  },
                  { term: t.sella.scope[0], detail: t.sella.scope[1] },
                  { term: t.sella.outcome[0], detail: t.sella.outcome[1] },
                ]}
              />
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 04 · ScoutHalo */}
      <section className="section eng-section" id="building-scouthalo" aria-labelledby="scouthalo-title">
        <div className="container">
          <SectionHeader eyebrow={t.scouthalo.eyebrow} title={t.scouthalo.title} titleId="scouthalo-title">
            <div>
              <Split>
                <div className="eng-prose">
                  <p className="eng-lead">{t.scouthalo.lead}</p>
                  <p>{t.scouthalo.body}</p>
                  <p className="eng-stage">
                    <span className="eng-label">{t.scouthalo.stageLabel}</span>
                    <span>{t.scouthalo.stage}</span>
                  </p>
                </div>
                <div className="cta-row eng-cta-row">
                  <a
                    href={SCOUTHALO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-primary"
                  >
                    {t.scouthalo.visit}
                  </a>
                  <Link href={href(locale, "/building-scouthalo")} className="cta-link cta-link-quiet">
                    {t.scouthalo.story}
                  </Link>
                </div>
              </Split>
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 05 · Metrics */}
      <section className="section eng-section" id="metrics" aria-labelledby="metrics-title">
        <div className="container">
          <SectionHeader eyebrow={t.metrics.eyebrow} title={t.metrics.title} titleId="metrics-title">
            <div>
              <dl className="eng-numbers">
                <div className="eng-numbers-row">
                  <dt>{t.metrics.time.kicker}</dt>
                  <dd>
                    <Figure
                      value={`~5 ${t.metrics.time.unit}`}
                      label={t.metrics.time.label}
                    />
                  </dd>
                </div>
                <div className="eng-numbers-row">
                  <dt>{t.metrics.quality.kicker}</dt>
                  <dd>
                    <Figure value="580" label={t.metrics.quality.unit} />
                    <Figure value="105" label={t.metrics.quality.e2e} />
                  </dd>
                </div>
                <div className="eng-numbers-row">
                  <dt>{t.metrics.scale.kicker}</dt>
                  <dd>
                    <Figure value="275K+" label={t.metrics.scale.loc} />
                    <Figure value="116" label={t.metrics.scale.pages} />
                    <Figure value="70" label={t.metrics.scale.routes} />
                    <Figure value="~40" label={t.metrics.scale.tables} />
                    <p className="eng-caption eng-numbers-note">{t.metrics.scale.note}</p>
                  </dd>
                </div>
                <div className="eng-numbers-row">
                  <dt>{t.metrics.agents.kicker}</dt>
                  <dd>
                    <Figure
                      value="5"
                      label={`${t.metrics.agents.label}, ${t.metrics.agents.occasionally}`}
                    />
                  </dd>
                </div>
              </dl>
              <p className="eng-caption eng-after">{t.metrics.caption}</p>
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 06 · Systems */}
      <section className="section eng-section" id="systems" aria-labelledby="systems-title">
        <div className="container">
          <SectionHeader eyebrow={t.systems.eyebrow} title={t.systems.title} titleId="systems-title" intro={t.systems.intro}>
            <div className="eng-systems">
              <System
                index="01"
                title={t.systems.search.title}
                aside={<Steps items={t.systems.search.steps.map((s) => ({ title: s }))} />}
              >
                <p className="eng-text">{t.systems.search.text}</p>
                <Why label={why}>{t.systems.search.why}</Why>
              </System>

              <System
                index="02"
                title={t.systems.landmark.title}
                aside={
                  <figure className="eng-landmark-figure">
                    <LandmarkDiagram label={t.diagram.landmark} />
                    <figcaption>
                      <ul className="eng-landmark-key">
                        <li className="is-ok">{t.systems.landmark.key[0]}</li>
                        <li className="is-open">{t.systems.landmark.key[1]}</li>
                        <li className="is-blocked">{t.systems.landmark.key[2]}</li>
                      </ul>
                      <span className="eng-caption">{t.systems.landmark.note}</span>
                    </figcaption>
                  </figure>
                }
              >
                <p className="eng-text">{t.systems.landmark.text}</p>
                <p className="eng-query">
                  <span className="eng-label">{t.systems.landmark.queryLabel}</span>
                  <q>{t.systems.landmark.query}</q>
                </p>
                <Why label={why}>{t.systems.landmark.why}</Why>
                <ul className="eng-list">
                  {t.systems.landmark.capabilities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </System>

              <System
                index="03"
                title={t.systems.evidence.title}
                aside={
                  <blockquote className="eng-principle">
                    <p>{t.systems.evidence.principle}</p>
                  </blockquote>
                }
              >
                <p className="eng-text">{t.systems.evidence.text}</p>
                <Why label={why}>{t.systems.evidence.why}</Why>
              </System>

              <System index="04" title={t.systems.knowledge.title}>
                <p className="eng-text">{t.systems.knowledge.text}</p>
                <Why label={why}>{t.systems.knowledge.why}</Why>
              </System>

              <System
                index="05"
                title={t.systems.geo.title}
                aside={
                  <ul className="eng-geo-list">
                    {t.systems.geo.items.map((g) => (
                      <li key={g.name}>
                        <span>{g.name}</span>
                        {g.status ? <span className="eng-geo-status">{t.status[g.status]}</span> : null}
                      </li>
                    ))}
                  </ul>
                }
              >
                <Why label={why}>{t.systems.geo.why}</Why>
              </System>

              <System index="06" title={t.systems.platformLabel}>
                <p className="eng-text">{t.systems.platform}</p>
              </System>
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 07 · Evaluation */}
      <section className="section eng-section" id="evidence" aria-labelledby="evidence-title">
        <div className="container">
          <SectionHeader
            eyebrow={t.evaluation.eyebrow}
            title={t.evaluation.title} titleId="evidence-title"
            intro={t.evaluation.intro}
          >
            <div>
              <Split
                aside={
                  <dl className="eng-eval-list">
                    {EVAL.map(([value, key]) => {
                      const [name, text] = t.evaluation[key];
                      return (
                        <div key={key}>
                          <dt>
                            <span className="eng-eval-value">{value}</span>
                            <span className="eng-label">{name}</span>
                          </dt>
                          <dd>{text}</dd>
                        </div>
                      );
                    })}
                  </dl>
                }
              >
                <p className="eng-label">{t.evaluation.primaryLabel}</p>
                <p className="eng-eval-score">
                  37<span className="eng-eval-slash">/</span>37
                </p>
                <p className="eng-text">{t.evaluation.primaryText}</p>
              </Split>
            </div>

            <div className="eng-block">
              <Facts
                rows={[
                  {
                    term: t.evaluation.practicesLabel,
                    detail: (
                      <ul className="eng-inline">
                        {t.evaluation.practices.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ),
                  },
                ]}
              />
              <p className="eng-caption eng-after">{t.evaluation.caption}</p>
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* 08 · AI-native */}
      <section className="section eng-section" id="ai-native" aria-labelledby="ai-title">
        <div className="container">
          <SectionHeader eyebrow={t.method.eyebrow} title={t.method.title} titleId="ai-title">
            <div>
              <Split
                aside={
                  <>
                    <p className="eng-label">{t.method.workflowLabel}</p>
                    <Steps
                      items={t.method.workflow.map((w, i) => ({
                        title: w.stage,
                        detail: (
                          <>
                            {w.detail.join(" · ")}
                            {i === 1 ? <span className="eng-steps-note">{t.method.agents}</span> : null}
                          </>
                        ),
                      }))}
                    />
                    <p className="eng-caption">{t.method.loop}</p>
                  </>
                }
              >
                <div className="eng-prose">
                  <p className="eng-lead">{t.method.lead}</p>
                  {t.method.body}
                </div>
              </Split>
            </div>

            {/* The thesis this method led to, published on agentoperator.io. */}
            <div className="eng-block eng-thesis" id="agent-operator-thesis">
              <Split
                aside={
                  <blockquote className="eng-principle" cite={AGENT_OPERATOR_URL}>
                    <p>{t.method.thesis.principle}</p>
                  </blockquote>
                }
              >
                <h3 className="eng-subhead">{t.method.thesis.title}</h3>
                <p className="eng-text">{t.method.thesis.text}</p>
                <div className="cta-row">
                  <a
                    href={AGENT_OPERATOR_URL}
                    hrefLang="en"
                    target="_blank"
                    rel="noopener"
                    className="cta-link"
                  >
                    {t.method.thesis.read}
                  </a>
                </div>
              </Split>
            </div>

            {/* Independent projects, in the thesis block's layout. */}
            {PROJECTS.map(([key, url]) => {
              const p = t.method.projects[key];
              return (
                <div key={key} className="eng-block" id={key}>
                  <Split
                    aside={
                      <>
                        <p className="eng-label">{p.label}</p>
                        <div className="eng-principle">
                          <p>{p.value}</p>
                        </div>
                      </>
                    }
                  >
                    <h3 className="eng-subhead">{p.title}</h3>
                    <p className="eng-text">{p.text}</p>
                    <div className="cta-row">
                      <a href={url} target="_blank" rel="noopener" className="cta-link">
                        {p.visit}
                      </a>
                    </div>
                  </Split>
                </div>
              );
            })}
          </SectionHeader>
        </div>
      </section>

      {/* 09 · Stack */}
      <section className="section eng-section" id="stack" aria-labelledby="stack-title">
        <div className="container">
          <SectionHeader eyebrow={t.stack.eyebrow} title={t.stack.title} titleId="stack-title" intro={t.stack.intro}>
            <div>
              <Facts rows={t.stack.groups.map((g) => ({ term: g.group, detail: joined(g.items) }))} />
            </div>
          </SectionHeader>
        </div>
      </section>

      {/* Closing */}
      <section className="section eng-closing" aria-labelledby="closing-title">
        <div className="container">
          <Reveal className="eng-closing-inner">
            <h2 className="eng-closing-title" id="closing-title">
              {t.closing.title}
            </h2>
            <p className="eng-closing-text">{t.closing.text}</p>
            <div className="hero-actions">
              <a
                href={SCOUTHALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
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
        </div>
      </section>
    </main>
  );
}
