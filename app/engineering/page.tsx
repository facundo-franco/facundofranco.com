import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import JsonLd from "@/components/JsonLd";
import { HeroDiagram, LandmarkDiagram } from "@/components/EngineeringVisuals";
import { pageMetadata } from "@/lib/metadata";
import { engineeringGraph } from "@/lib/schema";
import { SCOUTHALO_URL } from "@/lib/site";

const TITLE = "Engineering & Product | Facundo Franco";
const DESCRIPTION =
  "Explore Facundo Franco's technical background, AI-native engineering approach and the custom intelligence, geospatial systems and product infrastructure behind ScoutHalo.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/engineering",
});

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// ---------------------------------------------------------------------------
// Content. Every figure and claim here was supplied by Facundo; engineering
// figures come from an internal ScoutHalo repository audit, the timeline and
// agent count are founder-reported. Do not add or round any number.
// ---------------------------------------------------------------------------

// The sections, numbered as their eyebrows are.
const INDEX = [
  ["#foundation", "Foundation"],
  ["#progression", "Progression"],
  ["#building-scouthalo", "ScoutHalo"],
  ["#metrics", "Numbers"],
  ["#systems", "Systems"],
  ["#evidence", "Evaluation"],
  ["#ai-native", "Method"],
  ["#stack", "Stack"],
  ["#sella", "Sella"],
] as const;

// Areas of technical study, grouped by layer of the stack.
const STUDY = [
  { layer: "Interface", items: ["HTML & CSS", "JavaScript", "React & Next.js"] },
  {
    layer: "Server & data",
    items: ["Node.js & Express", "MongoDB", "REST APIs & GraphQL", "Full-Stack Development"],
  },
  { layer: "Cloud & place", items: ["AWS & Cloud Computing", "Geospatial Development"] },
] as const;

const PROGRESSION = [
  {
    stage: "The Technical Foundation",
    text: "Hands-on software development, technical education and approximately 20 development projects.",
  },
  {
    stage: "E-commerce",
    text: "Professional experience in digital commerce, customer behavior and business operations.",
  },
  {
    stage: "AI-Native Engineering",
    text: "Combining technical knowledge, product thinking and AI-assisted software development.",
  },
  {
    stage: "ScoutHalo",
    text: "Building an independent AI-powered location intelligence platform.",
  },
] as const;

const LOCATION_PIPELINE = [
  "Multi-provider candidate retrieval",
  "Structured query understanding",
  "Deterministic search ranking",
  "Candidate deduplication",
  "Evidence-based result evaluation",
  "Search diagnostics",
] as const;

const LANDMARK_CAPABILITIES = [
  "Landmark-aware search",
  "Geographic verification",
  "Visual evidence analysis",
  "Multilingual query understanding",
  "View confirmation and confidence classification",
] as const;

const EVIDENCE_CAPABILITIES = [
  "Evidence-backed claims",
  "Requirement-level confidence classification",
  "Unsupported claim removal",
  "Transparent ranking breakdowns",
  "Coordinate accuracy classification",
] as const;

// "Experimental" marks capabilities that are implemented but not part of the
// public product.
const GEOSPATIAL_CAPABILITIES = [
  { name: "Interactive 2D mapping", experimental: false },
  { name: "Geographic search interpretation", experimental: false },
  { name: "Verified map coordinates", experimental: false },
  { name: "Experimental 3D building visualization", experimental: true },
  { name: "Landmark-oriented viewpoint exploration", experimental: true },
  { name: "Photorealistic 3D development prototype", experimental: true },
] as const;

const KNOWLEDGE_CAPABILITIES = [
  "Canonical location identities",
  "Historical evidence storage",
  "Automated enrichment pipelines",
  "Scheduled data acquisition",
  "Geographic coverage analysis",
  "Data quality and freshness evaluation",
] as const;

const PLATFORM_CAPABILITIES = [
  "Google and email authentication",
  "Cross-device synchronization",
  "Local-first data persistence",
  "Subscription and payment management",
  "Personalized user experiences",
  "Saved locations and collections",
  "Integrated location planning",
  "Private media storage",
  "Account and profile management",
] as const;

const PRACTICES = [
  "Automated testing",
  "End-to-end testing",
  "Search evaluation harnesses",
  "Architecture guardrails",
  "Search diagnostics",
  "Continuous iteration",
] as const;

const WORKFLOW = [
  {
    stage: "Founder",
    detail: ["Product vision", "Design", "Strategy", "Decision-making"],
  },
  {
    stage: "AI-assisted engineering",
    detail: ["Parallel development", "Implementation", "Research", "Debugging"],
  },
  {
    stage: "Validation",
    detail: ["Testing", "Evaluation", "Product iteration"],
  },
  {
    stage: "Production",
    detail: ["Deployment", "Monitoring", "Continuous improvement"],
  },
] as const;

const STACK = [
  { group: "Application Engineering", items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Python"] },
  { group: "Infrastructure & Data", items: ["Supabase", "PostgreSQL", "Vercel"] },
  { group: "Artificial Intelligence", items: ["OpenAI", "Claude Code"] },
  {
    group: "Geospatial & Mapping",
    items: [
      "Leaflet",
      "MapLibre GL",
      "CesiumJS",
      "MapTiler",
      "OpenStreetMap",
      "Google Photorealistic 3D Tiles",
    ],
  },
  {
    group: "Data & Integrations",
    items: ["SerpAPI", "Wikidata", "Wikimedia Commons", "Stripe", "Resend"],
  },
] as const;

// ScoutHalo's own systems, set apart from the third-party stack.
const CUSTOM_SYSTEMS = [
  "Location Intelligence",
  "Landmark Visibility Intelligence",
  "Evidence & Verification",
  "Geospatial Engineering",
  "Knowledge Infrastructure",
  "Full-Stack Product Infrastructure",
] as const;

// Sella: an earlier, independent prototype. Only what was built; checkout is
// simulated and there are no live integrations, customers or revenue.
const SELLA_CAPABILITIES = [
  "Sales-oriented conversational AI",
  "Context-aware product recommendations from a demonstration catalog",
  "Conversation history",
  "Real-time streaming responses",
  "English and Rioplatense Spanish support",
  "Simulated checkout handover",
] as const;

const SELLA_STACK = ["JavaScript", "Node.js", "Express", "Anthropic Claude"] as const;

// How a sales conversation was meant to move, as opposed to a support reply.
const SELLA_FLOW = [
  { step: "Understand", text: "What the customer needs" },
  { step: "Recommend", text: "Relevant products from the catalog" },
  { step: "Guide", text: "Toward a purchase decision" },
  { step: "Hand over", text: "To checkout", simulated: true },
] as const;

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function SystemHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="eng-system-head">
      <span className="eng-system-index">{index}</span>
      <h3 className="eng-system-title">{title}</h3>
    </div>
  );
}

function CapabilityList({
  items,
  label = "Technical capabilities",
  className,
}: {
  items: readonly string[];
  label?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eng-cap-label">{label}</p>
      <ul className="eng-cap-list">
        {items.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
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
  tone: "halo" | "quality";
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

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function EngineeringPage() {
  return (
    <main id="main" className="eng">
      <JsonLd data={engineeringGraph({ name: TITLE, description: DESCRIPTION })} />

      {/* Hero */}
      <header className="eng-hero">
        <div className="container eng-hero-layout">
          <div className="eng-hero-copy">
            <p className="eyebrow reveal-load">Engineering &amp; Product</p>
            <h1 className="eng-hero-title reveal-load" style={d(80)}>
              From software development to <span className="eng-accent">AI-native</span>{" "}
              engineering.
            </h1>
            <p className="eng-hero-intro reveal-load" style={d(160)}>
              I build at the intersection of technology, design and business. My journey from
              hands-on software development and e-commerce to founding ScoutHalo reflects a
              continuous pursuit of building meaningful digital products and solving complex
              problems.
            </p>
            <nav className="eng-hero-index reveal-load" style={d(240)} aria-label="On this page">
              <ol>
                {INDEX.map(([href, label], i) => (
                  <li key={href}>
                    <a href={href}>
                      <span aria-hidden="true">0{i + 1}</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="eng-hero-visual reveal-load" style={d(200)}>
            <HeroDiagram />
          </div>
        </div>
      </header>

      {/* 01 · Technical foundation */}
      <section className="section eng-section" id="foundation" aria-labelledby="foundation-title">
        <div className="container">
          <SectionHeader
            eyebrow="01 · Foundation"
            title="The Technical Foundation"
            titleId="foundation-title"
          />

          <div className="eng-foundation">
            <Reveal className="eng-prose">
              <p className="eng-lead">
                Before founding ScoutHalo, I developed a foundation in software engineering through
                extensive hands-on training in JavaScript, React, frontend development, backend
                architecture and cloud computing.
              </p>
              <p>
                Throughout this period, I built approximately 20 projects, exploring full-stack
                applications, interactive interfaces, responsive design, backend systems and
                geospatial experiences using Leaflet.
              </p>
              <p>
                Combined with my professional experience in e-commerce, this technical foundation
                shaped my approach to building digital products at the intersection of technology,
                design and business.
              </p>
            </Reveal>

            <Reveal className="eng-foundation-figure" delay={120}>
              <p className="eng-big-figure">
                <span className="eng-big-number">~20</span>
                <span className="eng-big-caption">hands-on development projects</span>
              </p>
              <p className="eng-figure-note">Training and learning projects, not commercial products.</p>
            </Reveal>
          </div>

          <Reveal className="eng-study" delay={80}>
            <h3 className="eng-cap-label" id="study-title">Areas of technical study</h3>
            <div className="eng-study-layers" role="list" aria-labelledby="study-title">
              {STUDY.map((g) => (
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

          <Reveal className="eng-creative" delay={80}>
            <div>
              <p className="eng-cap-label">Creative foundation</p>
              <ul className="eng-creative-tools" aria-label="Creative courses">
                <li>Adobe Photoshop</li>
                <li>Adobe Premiere Pro</li>
              </ul>
            </div>
            <p className="eng-creative-text">
              Alongside my software development training, I completed courses in Adobe Photoshop
              and Adobe Premiere Pro, developing complementary skills in visual design, creative
              production and digital storytelling. This multidisciplinary background continues to
              influence my approach to product design, branding and user experience.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02 · Progression */}
      <section className="section eng-section" id="progression" aria-labelledby="progression-title">
        <div className="container">
          <SectionHeader
            eyebrow="02 · Progression"
            title="One path, four stages."
            titleId="progression-title"
            intro="Each stage built on the one before it: a technical foundation, professional experience in digital commerce, and an AI-native way of building that brought both together in ScoutHalo."
          />

          <ol className="eng-progression">
            {PROGRESSION.map((p, i) => (
              <Reveal
                as="li"
                key={p.stage}
                delay={i * 120}
                className={`eng-stage${i === PROGRESSION.length - 1 ? " eng-stage-current" : ""}`}
              >
                <span className="eng-stage-node" aria-hidden="true" />
                <span className="eng-stage-index">0{i + 1}</span>
                <h3 className="eng-stage-title">{p.stage}</h3>
                <p className="eng-stage-text">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 · Building ScoutHalo */}
      <section
        className="section eng-section eng-scouthalo"
        id="building-scouthalo"
        aria-labelledby="scouthalo-title"
      >
        <div className="container">
          <SectionHeader
            eyebrow="03 · ScoutHalo"
            title="Building ScoutHalo"
            titleId="scouthalo-title"
            intro="From concept to a functioning AI-native platform in five months."
          />

          <div className="eng-scouthalo-body">
            <Reveal className="eng-prose">
              <p className="eng-lead">
                I independently built ScoutHalo from concept to a functioning AI-powered location
                intelligence platform in approximately five months, leading its product strategy,
                creative direction, design and development through an AI-native engineering
                workflow.
              </p>
              <p>
                ScoutHalo is designed to help people discover and evaluate physical locations
                through intelligent search, real-world evidence and geospatial understanding.
              </p>
              <p>
                What began as a simple location discovery concept evolved into a comprehensive
                platform combining custom search intelligence, visual analysis, mapping,
                personalization and integrated planning tools.
              </p>
              <div className="cta-row">
                <a
                  href={SCOUTHALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-halo"
                >
                  Visit scouthalo.com ↗
                </a>
                <Link href="/building-scouthalo" className="cta-link cta-link-quiet">
                  Read the founder story →
                </Link>
              </div>
            </Reveal>

            <Reveal as="figure" className="eng-product-figure" delay={120}>
              <div className="eng-product-frame">
                <Image
                  src="/images/scouthalo-home-mobile-october-2026.webp"
                  width={924}
                  height={1327}
                  sizes="(max-width: 720px) 80vw, 340px"
                  alt="ScoutHalo's homepage on a phone: “AI search for places and things to do. Describe what you need. Find the right place.” above a search box with the example “Rooftop bar with sunset views for drinks with friends in Lisbon.”"
                />
              </div>
              <figcaption className="chapter-caption">ScoutHalo · scouthalo.com, October 2026</figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 · Metrics */}
      <section className="section eng-section" id="metrics" aria-labelledby="metrics-title">
        <div className="container">
          <SectionHeader
            eyebrow="04 · By the numbers"
            title="The engineering, measured."
            titleId="metrics-title"
          />

          <div className="eng-bento">
            <Reveal className="eng-tile eng-tile-time eng-tone-halo">
              <dl>
                <Metric
                  className="eng-metric-hero"
                  label="Development timeline"
                  value={
                    <>
                      5<span className="eng-unit">months</span>
                    </>
                  }
                  note="From concept to a functioning platform."
                />
              </dl>
              <span className="eng-months" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((m) => (
                  <span key={m} style={{ "--i": m } as CSSProperties} />
                ))}
              </span>
            </Reveal>

            <Reveal className="eng-tile eng-tile-solo eng-tone-halo" delay={80}>
              <dl>
                <Metric
                  className="eng-metric-hero"
                  label="Independent execution"
                  value="1"
                  note="Solo founder, leading product strategy, design and development."
                />
              </dl>
            </Reveal>

            <Reveal className="eng-tile eng-tile-arch eng-tone-infra" delay={60}>
              <p className="eng-tile-kicker">Engineering architecture</p>
              <dl className="eng-tile-row">
                <Metric label="Application pages" value="116" />
                <Metric label="API routes" value="70" />
                <Metric label="Database tables" value="~40" />
              </dl>
            </Reveal>

            <Reveal className="eng-tile eng-tile-loc eng-tone-halo" delay={120}>
              <dl>
                <Metric
                  label="Lines of TypeScript"
                  value="275K+"
                  note="An indication of codebase scale, not a measure of quality."
                />
              </dl>
            </Reveal>

            <Reveal className="eng-tile eng-tile-test eng-tone-quality" delay={60}>
              <p className="eng-tile-kicker">Testing &amp; evaluation</p>
              <dl className="eng-tile-row">
                <Metric label="Unit test files" value="580" />
                <Metric label="End-to-end test specifications" value="105" />
              </dl>
            </Reveal>

            <Reveal className="eng-tile eng-tile-agents eng-tone-halo" delay={120}>
              <dl>
                <Metric label="Parallel AI coding agents at peak" value="5" />
              </dl>
              <span className="eng-lanes" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((m) => (
                  <span key={m} style={{ "--i": m } as CSSProperties} />
                ))}
              </span>
            </Reveal>
          </div>

          <div className="eng-bento-foot">
            <ul className="eng-legend" aria-label="Colour key">
              <li className="eng-tone-halo">Development</li>
              <li className="eng-tone-infra">Infrastructure</li>
              <li className="eng-tone-quality">Engineering quality</li>
            </ul>
            <p className="eng-caption">
              Engineering figures based on an internal ScoutHalo repository audit. Development
              timeline and agent usage are founder-reported.
            </p>
          </div>
        </div>
      </section>

      {/* 05 · Systems */}
      <section className="section eng-section" id="systems" aria-labelledby="systems-title">
        <div className="container">
          <SectionHeader
            eyebrow="05 · Systems"
            title="The Systems Behind ScoutHalo"
            titleId="systems-title"
            intro="Beyond the interface, ScoutHalo combines custom-built intelligence, geospatial systems and full-stack infrastructure to make the physical world more searchable and understandable."
          />

          <div className="eng-systems">
            {/* 01 Location Intelligence: a pipeline */}
            <Reveal as="article" className="eng-system eng-system-pipeline">
              <div className="eng-system-intro">
                <SystemHead index="01" title="Location Intelligence" />
                <p className="eng-system-text">
                  A custom multi-source search architecture combining deterministic ranking,
                  AI-powered analysis, structured evidence and real-world data to discover and
                  evaluate physical locations.
                </p>
              </div>
              <div>
                <p className="eng-cap-label">Technical capabilities</p>
                <ol className="eng-pipeline">
                  {LOCATION_PIPELINE.map((s, i) => (
                    <li key={s}>
                      <span className="eng-pipeline-step" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{s}.</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {/* 02 Landmark Visibility: featured */}
            <Reveal as="article" className="eng-system eng-system-featured">
              <div className="eng-landmark-copy">
                <SystemHead index="02" title="Landmark Visibility Intelligence" />
                <p className="eng-system-text">
                  A specialized system for discovering locations with views of specific landmarks,
                  combining geographic information, visual analysis and source verification.
                </p>
                <p className="eng-query" aria-label="Example search">
                  <span className="eng-query-prompt" aria-hidden="true">
                    ›
                  </span>
                  Restaurants and rooftops with views of the Empire State Building
                </p>
                <p className="eng-system-text eng-system-text-quiet">
                  For example, instead of simply searching for restaurants in New York, users can
                  discover restaurants and rooftops with views of the Empire State Building.
                </p>
                <p className="eng-system-text eng-system-text-quiet">
                  This approach emerged from observing how people discover, share and experience
                  physical locations through social media and visual content.
                </p>
                <CapabilityList items={LANDMARK_CAPABILITIES} />
              </div>

              <figure className="eng-landmark-figure">
                <LandmarkDiagram />
                <figcaption>
                  <ul className="eng-landmark-key">
                    <li className="is-ok">View confirmed</li>
                    <li className="is-open">Unverified</li>
                    <li className="is-blocked">Obstructed</li>
                  </ul>
                  <span className="eng-landmark-note">Conceptual illustration</span>
                </figcaption>
              </figure>
            </Reveal>

            {/* 03 Evidence & 04 Geospatial */}
            <div className="eng-systems-pair">
              <Reveal as="article" className="eng-system eng-system-evidence">
                <SystemHead index="03" title="Evidence & Verification" />
                <blockquote className="eng-principle">
                  <p>Intelligence is only valuable when it can be trusted.</p>
                </blockquote>
                <p className="eng-system-text">
                  A custom verification architecture designed to distinguish supported information
                  from assumptions.
                </p>
                <CapabilityList items={EVIDENCE_CAPABILITIES} />
              </Reveal>

              <Reveal as="article" className="eng-system eng-system-geo" delay={100}>
                <SystemHead index="04" title="Geospatial Engineering" />
                <p className="eng-system-text">
                  Interactive mapping, geographic reasoning, coordinate verification and
                  experimental 3D environments designed to explore the physical world from
                  different perspectives.
                </p>
                <p className="eng-cap-label">Technical capabilities</p>
                <ul className="eng-geo-list">
                  {GEOSPATIAL_CAPABILITIES.map((g) => (
                    <li key={g.name} className={g.experimental ? "is-experimental" : undefined}>
                      <span>{g.name}</span>
                      <span className="eng-status">
                        {g.experimental ? "Experimental" : "In product"}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="eng-system-footnote">
                  Experimental capabilities are implemented in development and are not part of the
                  publicly available product.
                </p>
              </Reveal>
            </div>

            {/* 05 Knowledge & 06 Platform */}
            <div className="eng-systems-pair eng-systems-pair-flip">
              <Reveal as="article" className="eng-system eng-system-knowledge">
                <SystemHead index="05" title="Knowledge Infrastructure" />
                <p className="eng-system-text">
                  A continuously enriched location knowledge graph with canonical place identities,
                  historical evidence, automated data acquisition and geographic coverage analysis.
                </p>
                <CapabilityList items={KNOWLEDGE_CAPABILITIES} className="eng-graph-list" />
              </Reveal>

              <Reveal as="article" className="eng-system eng-system-platform" delay={100}>
                <SystemHead index="06" title="Full-Stack Product Infrastructure" />
                <p className="eng-system-text">
                  An integrated application infrastructure connecting discovery, personalization,
                  planning and account management.
                </p>
                <CapabilityList items={PLATFORM_CAPABILITIES} className="eng-platform-list" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Evaluation */}
      <section className="section eng-section" id="evidence" aria-labelledby="evidence-title">
        <div className="container">
          <SectionHeader
            eyebrow="06 · Evaluation"
            title="Engineering Through Evidence"
            titleId="evidence-title"
            intro="Building intelligent systems requires more than implementation. It requires continuous evaluation, measurable performance and an understanding of where systems succeed or fail."
          />

          <Reveal className="eng-eval">
            <div className="eng-eval-primary">
              <p className="eng-cap-label">Landmark view benchmark</p>
              <p className="eng-eval-score">
                37<span className="eng-eval-slash">/</span>37
              </p>
              <p className="eng-eval-text">
                Correct confirmed landmark views in an internal evaluation across four cities.
              </p>
              <Cells filled={37} total={37} tone="halo" />
            </div>

            <dl className="eng-eval-list">
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">100%</span>
                  <span className="eng-eval-name">Precision</span>
                </dt>
                <dd>
                  <Bar value={100} tone="halo" />
                  On 37 confirmed views in this specific benchmark.
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">88%</span>
                  <span className="eng-eval-name">Recall</span>
                </dt>
                <dd>
                  <Cells filled={37} total={42} tone="halo" />
                  37 of 42 evaluated views.
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">82%</span>
                  <span className="eng-eval-name">Precision</span>
                </dt>
                <dd>
                  <Bar value={82} tone="quality" />
                  On a held-out multilingual query interpretation test set.
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">0</span>
                  <span className="eng-eval-name">Misreads</span>
                </dt>
                <dd>
                  <Cells filled={0} total={253} columns={46} tone="quality" />
                  Landmark-query misreads across 253 ordinary queries in the evaluated dataset.
                </dd>
              </div>
            </dl>
          </Reveal>

          <p className="eng-caption eng-eval-caption">
            Results from internal engineering evaluations. Performance varies across locations,
            queries and data availability.
          </p>

          <Reveal className="eng-practices" delay={80}>
            <h3 className="eng-cap-label">Engineering practices</h3>
            <ul>
              {PRACTICES.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 07 · AI-native */}
      <section className="section eng-section" id="ai-native" aria-labelledby="ai-title">
        <div className="container">
          <SectionHeader
            eyebrow="07 · Method"
            title="An AI-Native Approach to Building"
            titleId="ai-title"
          />

          <div className="eng-ai">
            <Reveal className="eng-prose">
              <p className="eng-lead">
                My development workflow combines technical knowledge, product judgment, creative
                direction and AI-assisted implementation.
              </p>
              <p>
                Using Claude Code and coordinating up to five parallel coding agents, I accelerate
                development while maintaining ownership of product direction, design decisions,
                system evaluation and quality standards.
              </p>
              <p>
                Rather than treating AI as a replacement for product thinking, I use it as an
                extension of my ability to explore ideas, solve technical problems and turn
                concepts into functioning systems.
              </p>
            </Reveal>

            <Reveal className="eng-flow" delay={120}>
              <p className="eng-flow-owner" aria-hidden="true">
                <span>Founder ownership</span>
              </p>
              <ol className="eng-flow-steps" aria-label="Development workflow">
                {WORKFLOW.map((w, i) => (
                  <li key={w.stage} className={`eng-flow-step eng-flow-step-${i + 1}`}>
                    <p className="eng-flow-stage">
                      <span className="eng-flow-index" aria-hidden="true">
                        0{i + 1}
                      </span>
                      {w.stage}
                    </p>
                    <p className="eng-flow-detail">{w.detail.join(" · ")}</p>
                    {i === 1 ? (
                      <span className="eng-flow-agents" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map((a) => (
                          <span key={a} style={{ "--i": a } as CSSProperties} />
                        ))}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
              <p className="eng-flow-loop">Production feeds back into the next decision.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08 · Stack */}
      <section className="section eng-section" id="stack" aria-labelledby="stack-title">
        <div className="container">
          <SectionHeader
            eyebrow="08 · Stack"
            title="Technology & Infrastructure"
            titleId="stack-title"
            intro="The technologies powering ScoutHalo's intelligence, application infrastructure and geospatial capabilities."
          />

          <Reveal className="eng-stack">
            <div className="eng-stack-custom">
              <p className="eng-cap-label">Built in-house</p>
              <p className="eng-stack-custom-text">
                ScoutHalo&apos;s own systems, designed and built on top of the stack below.
              </p>
              <ul>
                {CUSTOM_SYSTEMS.map((s, i) => (
                  <li key={s}>
                    <a href="#systems">
                      <span aria-hidden="true">0{i + 1}</span>
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="eng-stack-third">
              <p className="eng-cap-label">Third-party technologies</p>
              <dl className="eng-stack-groups">
                {STACK.map((g) => (
                  <div key={g.group} className="eng-stack-group">
                    <dt>{g.group}</dt>
                    <dd>
                      <ul>
                        {g.items.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 09 · Sella */}
      <section className="section eng-section eng-sella" id="sella" aria-labelledby="sella-title">
        <div className="container">
          <SectionHeader
            eyebrow="09 · Previous venture"
            title="Before ScoutHalo: Sella"
            titleId="sella-title"
            intro="An independent AI product prototype, developed before I decided to focus exclusively on ScoutHalo."
          />

          <Reveal as="article" className="eng-sella-card">
            <div className="eng-sella-top">
              <div className="eng-sella-copy">
                <div className="eng-sella-id">
                  <h3 className="eng-sella-name" id="sella-name">
                    Sella
                  </h3>
                  <p className="eng-sella-status">
                    <span className="eng-sella-badge">Prototype</span>
                    Development discontinued to focus on ScoutHalo.
                  </p>
                </div>
                <p className="eng-sella-headline">AI designed to sell, not just respond.</p>
                <div className="eng-sella-text">
                  <p>
                    Sella was an AI-powered sales assistant for e-commerce, conceived after
                    researching the limitations of conversational commerce solutions across Uruguay
                    and Argentina.
                  </p>
                  <p>
                    Rather than simply answering customer support questions, Sella was designed to
                    understand customer needs, recommend relevant products and actively guide
                    conversations toward purchase decisions.
                  </p>
                  <p>
                    I independently developed the prototype and initiated commercial outreach
                    before deciding to concentrate my efforts on ScoutHalo.
                  </p>
                </div>
              </div>

              <figure className="eng-sella-figure">
                <ol className="eng-sella-flow" aria-label="How a Sella conversation was designed to move">
                  {SELLA_FLOW.map((f, i) => (
                    <li key={f.step} className={"simulated" in f ? "is-simulated" : undefined}>
                      <span className="eng-sella-flow-index" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <span className="eng-sella-flow-step">{f.step}</span>
                      <span className="eng-sella-flow-text">{f.text}</span>
                      {"simulated" in f ? (
                        <span className="eng-sella-flow-tag">Simulated</span>
                      ) : null}
                    </li>
                  ))}
                </ol>
                <figcaption className="eng-landmark-note">
                  Conceptual illustration · checkout was simulated, not processed
                </figcaption>
              </figure>
            </div>

            <div className="eng-sella-bottom">
              <CapabilityList
                items={SELLA_CAPABILITIES}
                label="Implemented capabilities"
                className="eng-sella-caps"
              />

              <div className="eng-sella-side">
                <dl className="eng-sella-metrics">
                  <div>
                    <dt>Backend development timeline</dt>
                    <dd>
                      3<span className="eng-unit">days</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Git commits</dt>
                    <dd>9</dd>
                  </div>
                  <div>
                    <dt>Supported languages</dt>
                    <dd>2</dd>
                  </div>
                </dl>
                <p className="eng-caption">Figures from the Sella repository.</p>

                <p className="eng-cap-label eng-sella-stack-label">Technology stack</p>
                <ul className="eng-sella-stack">
                  {SELLA_STACK.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing */}
      <section className="section eng-closing" aria-labelledby="closing-title">
        <div className="container">
          <Reveal className="eng-closing-inner">
            <h2 className="eng-closing-title" id="closing-title">
              Building at the intersection of intelligence and the physical world.
            </h2>
            <p className="eng-closing-text">
              ScoutHalo represents the convergence of my technical background, commercial
              experience, creative curiosity and belief in the potential of AI-native product
              development.
            </p>
            <p className="eng-closing-text">
              It is the foundation of a much larger vision for how we discover, understand and
              interact with the physical world.
            </p>
            <div className="hero-actions">
              <a
                href={SCOUTHALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                Explore ScoutHalo ↗
              </a>
              <Link href="/#contact" className="button button-secondary">
                Connect with me
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
