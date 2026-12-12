import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import { HeroDiagram, LandmarkDiagram } from "@/components/EngineeringVisuals";
import { pageMetadata } from "@/lib/metadata";
import { engineeringGraph } from "@/lib/schema";
import { SCOUTHALO_URL, SELLA_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { engineering, type Status } from "@/i18n/engineering";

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

// Capabilities over time, on a shared 2023–2027 axis (0 = Jan 2023,
// 1 = Jan 2027). E-commerce uses the dates the site already states: from
// around 2024, for about a year and a half. Periods overlap on purpose. Same
// order as progression.path in the copy.
const PATH: {
  /** Omitted when the period's dates aren't confirmed: the row then shows no bar. */
  start?: number;
  end?: number;
  tone: "infra" | "muted" | "sella" | "halo";
  approx?: boolean;
  ongoing?: boolean;
  link?: string;
}[] = [
  { start: 0, end: 0.5, tone: "infra", approx: true },
  { tone: "muted", approx: true, link: "/about#operating" },
  { start: 0.75, end: 0.8125, tone: "infra", approx: true },
  { start: 0.7917, end: 0.875, approx: true, tone: "sella", link: "#sella" },
  { start: 0.8125, end: 0.9375, tone: "halo", ongoing: true, link: "#building-scouthalo" },
];

const AXIS = ["2023", "2024", "2025", "2026"] as const;

// From the Sella-AI and sella-agent repositories: an OpenAI model in the
// March–April version, Anthropic Claude in the June backend.
const SELLA_STACK = ["JavaScript", "Node.js", "Express", "OpenAI API", "Anthropic Claude"] as const;

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function StatusTag({ status, labels }: { status?: Status; labels: Record<Status, string> }) {
  if (!status) return null;
  return <span className={`eng-status eng-status-${status}`}>{labels[status]}</span>;
}

function SystemHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="eng-system-head">
      <span className="eng-system-index">{index}</span>
      <h3 className="eng-system-title">{title}</h3>
    </div>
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

function CapabilityList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`eng-cap-list${className ? ` ${className}` : ""}`}>
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}

// A proportion drawn as cells: `filled` of `total`, one cell per item.
function Cells({
  filled,
  total,
  tone,
  columns = total,
}: {
  filled: number;
  total: number;
  tone: "halo" | "neutral";
  columns?: number;
}) {
  return (
    <span
      className={`eng-cells eng-cells-${tone}`}
      style={{ "--cols": columns } as CSSProperties}
      aria-hidden="true"
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < filled ? "is-on" : undefined} />
      ))}
    </span>
  );
}

function Bar({ value, tone }: { value: number; tone: "halo" | "quality" }) {
  return (
    <span className={`eng-bar eng-bar-${tone}`} aria-hidden="true">
      <span style={{ "--value": value / 100 } as CSSProperties} />
    </span>
  );
}

function Metric({
  value,
  label,
  note,
  className,
}: {
  value: ReactNode;
  label: string;
  note?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`eng-metric${className ? ` ${className}` : ""}`}>
      <dt className="eng-metric-label">{label}</dt>
      <dd className="eng-metric-value">{value}</dd>
      {note ? <dd className="eng-metric-note">{note}</dd> : null}
    </div>
  );
}

function Lanes({ solid, extra, className }: { solid: number; extra: number; className: string }) {
  return (
    <span className={className} aria-hidden="true">
      {Array.from({ length: solid + extra }, (_, i) => (
        <span
          key={i}
          className={i >= solid ? "is-occasional" : undefined}
          style={{ "--i": i + 1 } as CSSProperties}
        />
      ))}
    </span>
  );
}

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
          <SectionHeader
            eyebrow={t.foundation.eyebrow}
            title={t.foundation.title}
            titleId="foundation-title"
          />

          <div className="eng-foundation">
            <Reveal className="eng-prose">
              <p className="eng-lead">{t.foundation.lead}</p>
              {t.foundation.body}
            </Reveal>

            <Reveal className="eng-foundation-figure" delay={120}>
              <p className="eng-big-figure">
                <span className="eng-big-number">~20</span>
                <span className="eng-big-caption">{t.foundation.bigCaption}</span>
              </p>
              <ul className="eng-habits" aria-label={t.foundation.habitsLabel}>
                {t.foundation.habits.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="eng-figure-note">{t.foundation.figureNote}</p>
            </Reveal>
          </div>

          <Reveal className="eng-study" delay={80}>
            <h3 className="eng-cap-label" id="study-title">
              {t.foundation.studyLabel}
            </h3>
            <div className="eng-study-layers" role="list" aria-labelledby="study-title">
              {t.foundation.study.map((g) => (
                <div className="eng-study-layer" role="listitem" key={g.layer}>
                  <p className="eng-study-layer-name">{g.layer}</p>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 · Progression */}
      <section className="section eng-section" id="progression" aria-labelledby="progression-title">
        <div className="container">
          <SectionHeader
            eyebrow={t.progression.eyebrow}
            title={t.progression.title}
            titleId="progression-title"
            intro={t.progression.intro}
          />

          <Reveal className="eng-path-wrap">
            <div className="eng-path-axis" aria-hidden="true">
              <span />
              <div className="eng-path-years">
                {AXIS.map((y, i) => (
                  <span key={y} style={{ "--s": i / 4 } as CSSProperties}>
                    {y}
                  </span>
                ))}
              </div>
            </div>
            <ol className="eng-path">
              {t.progression.path.map((row, i) => {
                const p = PATH[i];
                return (
                  <li key={row.title} className={`eng-path-row eng-path-${p.tone}`}>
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
                          className={`eng-path-bar${p.approx ? " is-approx" : ""}`}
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
            <p className="eng-caption eng-path-caption">{t.progression.caption}</p>
          </Reveal>
        </div>
      </section>

      {/* 03 · Sella */}
      <section className="section eng-section eng-sella" id="sella" aria-labelledby="sella-title">
        <div className="container">
          <SectionHeader eyebrow={t.sella.eyebrow} title={t.sella.title} titleId="sella-title" />

          <Reveal as="article" className="eng-sella-card">
            <div className="eng-sella-top">
              <div className="eng-sella-copy">
                <div className="eng-sella-id">
                  <p className="eng-sella-name">Sella</p>
                  <p className="eng-sella-status">
                    <span className="eng-sella-badge">{t.sella.badge}</span>
                  </p>
                </div>
                <p className="eng-sella-headline">{t.sella.headline}</p>
                <div className="eng-sella-text">{t.sella.body}</div>
                <div className="cta-row">
                  <a
                    href={SELLA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button eng-sella-button"
                  >
                    {t.sella.visit}
                  </a>
                </div>
              </div>

              <figure className="eng-sella-figure">
                <ol className="eng-sella-flow" aria-label={t.sella.flowLabel}>
                  {t.sella.flow.map((f, i) => (
                    <li key={f.step} className={f.simulated ? "is-simulated" : undefined}>
                      <span className="eng-sella-flow-index" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className="eng-sella-flow-step">{f.step}</span>
                      <span className="eng-sella-flow-text">{f.text}</span>
                      {f.simulated ? (
                        <span className="eng-sella-flow-tag">{t.sella.simulated}</span>
                      ) : null}
                    </li>
                  ))}
                </ol>
                <figcaption className="eng-note">{t.sella.flowCaption}</figcaption>
              </figure>
            </div>

            <div className="eng-sella-bottom">
              <div>
                <p className="eng-cap-label">{t.sella.built}</p>
                <CapabilityList items={t.sella.capabilities} className="eng-cap-list-2" />
                <ul className="eng-chips eng-sella-stack" aria-label={t.sella.stackLabel}>
                  {SELLA_STACK.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="eng-sella-side">
                <p className="eng-sella-metric">
                  <span className="eng-sella-metric-value">
                    3<span className="eng-unit">{t.sella.metricUnit}</span>
                  </span>
                  <span className="eng-sella-metric-label">{t.sella.metricLabel}</span>
                </p>
                <p className="eng-caption">{t.sella.metricCaption}</p>
                <dl className="eng-sella-limits">
                  {[t.sella.scope, t.sella.outcome].map(([term, text]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 · ScoutHalo */}
      <section
        className="section eng-section eng-scouthalo"
        id="building-scouthalo"
        aria-labelledby="scouthalo-title"
      >
        <div className="container">
          <SectionHeader
            eyebrow={t.scouthalo.eyebrow}
            title={t.scouthalo.title}
            titleId="scouthalo-title"
          />

          <Reveal className="eng-prose eng-scouthalo-summary">
            <p className="eng-lead">{t.scouthalo.lead}</p>
            <p>{t.scouthalo.body}</p>
            <p className="eng-scouthalo-stage">
              <span className="eng-cap-label">{t.scouthalo.stageLabel}</span>
              <span>{t.scouthalo.stage}</span>
            </p>
            <div className="cta-row">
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
          </Reveal>
        </div>
      </section>

      {/* 05 · Metrics */}
      <section className="section eng-section" id="metrics" aria-labelledby="metrics-title">
        <div className="container">
          <SectionHeader eyebrow={t.metrics.eyebrow} title={t.metrics.title} titleId="metrics-title" />

          <div className="eng-bento">
            <Reveal className="eng-tile eng-tile-time eng-tone-halo">
              <p className="eng-tile-kicker">{t.metrics.time.kicker}</p>
              <div className="eng-time">
                <p className="eng-time-value">
                  ~5<span className="eng-unit">{t.metrics.time.unit}</span>
                </p>
                <p className="eng-time-label">{t.metrics.time.label}</p>
              </div>
              <span className="eng-months" aria-hidden="true">
                {t.metrics.time.months.map((m, i) => (
                  <span key={m} style={{ "--i": i + 1 } as CSSProperties}>
                    {m}
                  </span>
                ))}
              </span>
            </Reveal>

            <Reveal className="eng-tile eng-tile-test eng-tone-quality" delay={80}>
              <p className="eng-tile-kicker">{t.metrics.quality.kicker}</p>
              <dl className="eng-tile-stack">
                <Metric className="eng-metric-big" label={t.metrics.quality.unit} value="580" />
                <Metric label={t.metrics.quality.e2e} value="105" />
              </dl>
            </Reveal>

            <Reveal className="eng-tile eng-tile-arch eng-tone-infra" delay={60}>
              <p className="eng-tile-kicker">{t.metrics.scale.kicker}</p>
              <dl className="eng-tile-row">
                <Metric label={t.metrics.scale.loc} value="275K+" />
                <Metric label={t.metrics.scale.pages} value="116" />
                <Metric label={t.metrics.scale.routes} value="70" />
                <Metric label={t.metrics.scale.tables} value="~40" />
              </dl>
              <p className="eng-tile-note">{t.metrics.scale.note}</p>
            </Reveal>

            <Reveal className="eng-tile eng-tile-agents eng-tone-halo" delay={120}>
              <p className="eng-tile-kicker">{t.metrics.agents.kicker}</p>
              <dl>
                <Metric
                  label={t.metrics.agents.label}
                  value={
                    <>
                      5<span className="eng-unit">{t.metrics.agents.occasionally}</span>
                    </>
                  }
                />
              </dl>
              <Lanes solid={5} extra={2} className="eng-lanes" />
            </Reveal>
          </div>

          <div className="eng-bento-foot">
            <ul className="eng-legend" aria-label={t.metrics.legendLabel}>
              <li className="eng-tone-halo">{t.metrics.legend[0]}</li>
              <li className="eng-tone-quality">{t.metrics.legend[1]}</li>
              <li className="eng-tone-infra">{t.metrics.legend[2]}</li>
            </ul>
            <p className="eng-caption">{t.metrics.caption}</p>
          </div>
        </div>
      </section>

      {/* 06 · Systems */}
      <section className="section eng-section" id="systems" aria-labelledby="systems-title">
        <div className="container">
          <SectionHeader
            eyebrow={t.systems.eyebrow}
            title={t.systems.title}
            titleId="systems-title"
            intro={t.systems.intro}
          />

          <div className="eng-systems">
            {/* 01 Search & ranking */}
            <Reveal as="article" className="eng-system eng-system-pipeline">
              <div>
                <SystemHead index="01" title={t.systems.search.title} />
                <p className="eng-system-text">{t.systems.search.text}</p>
                <Why label={why}>{t.systems.search.why}</Why>
              </div>
              <ol className="eng-pipeline">
                {t.systems.search.steps.map((s, i) => (
                  <li key={s}>
                    <span className="eng-pipeline-step" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* 02 Landmark visibility: featured */}
            <Reveal as="article" className="eng-system eng-system-featured">
              <div className="eng-landmark-copy">
                <SystemHead index="02" title={t.systems.landmark.title} />
                <p className="eng-system-text">{t.systems.landmark.text}</p>
                <p className="eng-query" aria-label={t.systems.landmark.queryLabel}>
                  <span className="eng-query-prompt" aria-hidden="true">
                    ›
                  </span>
                  {t.systems.landmark.query}
                </p>
                <Why label={why}>{t.systems.landmark.why}</Why>
                <CapabilityList items={t.systems.landmark.capabilities} />
              </div>

              <figure className="eng-landmark-figure">
                <LandmarkDiagram label={t.diagram.landmark} />
                <figcaption>
                  <ul className="eng-landmark-key">
                    <li className="is-ok">{t.systems.landmark.key[0]}</li>
                    <li className="is-open">{t.systems.landmark.key[1]}</li>
                    <li className="is-blocked">{t.systems.landmark.key[2]}</li>
                  </ul>
                  <span className="eng-note">{t.systems.landmark.note}</span>
                </figcaption>
              </figure>
            </Reveal>

            {/* 03–05: open columns, no boxes */}
            <div className="eng-systems-open">
              <Reveal as="article" className="eng-open">
                <SystemHead index="03" title={t.systems.evidence.title} />
                <blockquote className="eng-principle">
                  <p>{t.systems.evidence.principle}</p>
                </blockquote>
                <p className="eng-system-text">{t.systems.evidence.text}</p>
                <Why label={why}>{t.systems.evidence.why}</Why>
              </Reveal>

              <Reveal as="article" className="eng-open" delay={80}>
                <SystemHead index="04" title={t.systems.knowledge.title} />
                <p className="eng-system-text">{t.systems.knowledge.text}</p>
                <Why label={why}>{t.systems.knowledge.why}</Why>
              </Reveal>

              <Reveal as="article" className="eng-open" delay={160}>
                <SystemHead index="05" title={t.systems.geo.title} />
                <Why label={why}>{t.systems.geo.why}</Why>
                <ul className="eng-geo-list">
                  {t.systems.geo.items.map((g) => (
                    <li key={g.name}>
                      <span>{g.name}</span>
                      <StatusTag status={g.status} labels={t.status} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal className="eng-platform">
              <p className="eng-cap-label">{t.systems.platformLabel}</p>
              <p className="eng-platform-text">{t.systems.platform}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 · Evaluation */}
      <section className="section eng-section" id="evidence" aria-labelledby="evidence-title">
        <div className="container">
          <SectionHeader
            eyebrow={t.evaluation.eyebrow}
            title={t.evaluation.title}
            titleId="evidence-title"
            intro={t.evaluation.intro}
          />

          <Reveal className="eng-eval">
            <div className="eng-eval-primary">
              <p className="eng-cap-label">{t.evaluation.primaryLabel}</p>
              <p className="eng-eval-score">
                37<span className="eng-eval-slash">/</span>37
              </p>
              <p className="eng-eval-text">{t.evaluation.primaryText}</p>
              <Cells filled={37} total={37} tone="halo" />
            </div>

            <dl className="eng-eval-list">
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">88%</span>
                  <span className="eng-eval-name">{t.evaluation.recall[0]}</span>
                </dt>
                <dd>
                  <Cells filled={37} total={42} tone="halo" />
                  {t.evaluation.recall[1]}
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">82%</span>
                  <span className="eng-eval-name">{t.evaluation.multilingual[0]}</span>
                </dt>
                <dd>
                  <Bar value={82} tone="quality" />
                  {t.evaluation.multilingual[1]}
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">0</span>
                  <span className="eng-eval-name">{t.evaluation.misreads[0]}</span>
                </dt>
                <dd>
                  <Cells filled={0} total={253} columns={46} tone="neutral" />
                  {t.evaluation.misreads[1]}
                </dd>
              </div>
            </dl>
          </Reveal>

          <p className="eng-caption eng-eval-caption">{t.evaluation.caption}</p>

          <Reveal className="eng-practices" delay={80}>
            <h3 className="eng-cap-label">{t.evaluation.practicesLabel}</h3>
            <ul className="eng-chips">
              {t.evaluation.practices.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 08 · AI-native */}
      <section className="section eng-section" id="ai-native" aria-labelledby="ai-title">
        <div className="container">
          <SectionHeader eyebrow={t.method.eyebrow} title={t.method.title} titleId="ai-title" />

          <div className="eng-ai">
            <Reveal className="eng-prose">
              <p className="eng-lead">{t.method.lead}</p>
              {t.method.body}
            </Reveal>

            <Reveal className="eng-flow" delay={120}>
              <p className="eng-flow-owner" aria-hidden="true">
                <span>{t.method.owner}</span>
              </p>
              <ol className="eng-flow-steps" aria-label={t.method.workflowLabel}>
                {t.method.workflow.map((w, i) => (
                  <li key={w.stage} className={`eng-flow-step eng-flow-step-${i + 1}`}>
                    <p className="eng-flow-stage">
                      <span className="eng-flow-index" aria-hidden="true">
                        0{i + 1}
                      </span>
                      {w.stage}
                    </p>
                    <p className="eng-flow-detail">{w.detail.join(" · ")}</p>
                    {i === 1 ? (
                      <>
                        <Lanes solid={5} extra={2} className="eng-flow-agents" />
                        <p className="eng-flow-agents-label">{t.method.agents}</p>
                      </>
                    ) : null}
                  </li>
                ))}
              </ol>
              <p className="eng-flow-loop">{t.method.loop}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 09 · Stack */}
      <section className="section eng-section" id="stack" aria-labelledby="stack-title">
        <div className="container">
          <SectionHeader
            eyebrow={t.stack.eyebrow}
            title={t.stack.title}
            titleId="stack-title"
            intro={t.stack.intro}
          />

          <Reveal>
            <dl className="eng-stack-groups">
              {t.stack.groups.map((g) => (
                <div key={g.group} className="eng-stack-group">
                  <dt>{g.group}</dt>
                  <dd>
                    <ul className="eng-chips">
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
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
