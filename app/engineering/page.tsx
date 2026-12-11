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
// Content. Every figure and claim here was supplied by Facundo: engineering
// figures come from an internal ScoutHalo repository audit; the timeline and
// agent counts are founder-reported. Do not add or round any number.
// ---------------------------------------------------------------------------

// The sections, numbered as their eyebrows are.
const INDEX = [
  ["#foundation", "Foundation"],
  ["#progression", "Progression"],
  ["#sella", "Sella"],
  ["#building-scouthalo", "ScoutHalo"],
  ["#metrics", "Numbers"],
  ["#systems", "Systems"],
  ["#evidence", "Evaluation"],
  ["#ai-native", "Method"],
  ["#stack", "Stack"],
] as const;

// The strongest evidence, shown in the hero.
const PROOF = [
  { value: "~5 months", label: "Focused development, Apr–Sep 2026", href: "#metrics" },
  { value: "1", label: "Independent founder", href: "#metrics" },
  { value: "580", label: "Unit test files", href: "#metrics" },
  { value: "37/37", label: "Correct confirmed landmark views, internal benchmark", href: "#evidence" },
] as const;

// Areas of technical study, grouped by layer of the stack.
const STUDY = [
  { layer: "Interface", items: ["HTML & CSS", "JavaScript", "React & Next.js"] },
  { layer: "Server & data", items: ["Node.js & Express", "MongoDB", "REST APIs & GraphQL"] },
  { layer: "Cloud & place", items: ["Cloud computing", "Leaflet & geospatial apps"] },
] as const;

// Capabilities over time, on a shared 2023–2027 axis (0 = Jan 2023,
// 1 = Jan 2027). E-commerce uses the dates the site already states: from
// around 2024, for about a year and a half. Periods overlap on purpose.
const PATH: {
  when: string;
  title: string;
  text: string;
  /** Omitted when the period's dates aren't confirmed: the row then shows no bar. */
  start?: number;
  end?: number;
  tone: "infra" | "muted" | "sella" | "halo";
  approx?: boolean;
  ongoing?: boolean;
  link?: { href: string; label: string };
}[] = [
  {
    when: "2023–2024",
    title: "Technical Foundation",
    text: "Self-directed software development training and approximately 20 hands-on projects.",
    start: 0,
    end: 0.5,
    tone: "infra",
    approx: true,
  },
  {
    when: "About 1.5 years",
    title: "Commercial Experience",
    text: "Professional experience in digital commerce, customer behavior and business operations.",
    tone: "muted",
    approx: true,
    link: { href: "/about#operating", label: "Operating on Mercado Libre" },
  },
  {
    when: "Early 2026",
    title: "AI Exploration",
    text: "Discovering the potential of AI-native software development and experimenting with new development workflows.",
    start: 0.75,
    end: 0.8125,
    tone: "infra",
    approx: true,
  },
  {
    when: "2026",
    title: "Sella",
    text: "First hands-on AI product initiative, combining market research, development, interactive demonstrations and direct customer outreach.",
    start: 0.85,
    end: 0.866,
    tone: "sella",
    link: { href: "#sella", label: "About Sella" },
  },
  {
    when: "Apr–Sep 2026",
    title: "ScoutHalo",
    text: "Focused development toward the first functioning version, which keeps evolving.",
    start: 0.8125,
    end: 0.9375,
    tone: "halo",
    ongoing: true,
    link: { href: "#building-scouthalo", label: "About ScoutHalo" },
  },
];

const AXIS = ["2023", "2024", "2025", "2026"] as const;

// Sella. Facts as supplied: a functioning demonstration; demonstration
// catalog; simulated checkout links; no WhatsApp integration or payment
// processing; outreach happened, no paying customers or results.
const SELLA_CAPABILITIES = [
  "Sales-oriented conversational AI",
  "Product recommendations from a demonstration catalog",
  "Conversation history",
  "Real-time streaming responses",
  "English and Rioplatense Spanish",
  "Simulated checkout handover",
] as const;

const SELLA_STACK = ["JavaScript", "Node.js", "Express", "Anthropic Claude"] as const;

const SELLA_FLOW = [
  { step: "Understand", text: "What the customer needs" },
  { step: "Recommend", text: "Relevant products from the catalog" },
  { step: "Guide", text: "Toward a purchase decision" },
  { step: "Hand over", text: "To checkout", simulated: true },
] as const;

// Product status, shown only where it is confirmed. "experimental" is what
// the supplied audit says without saying whether it is feature-flagged or
// development-only; "prototype" is development-only.
type Status = "production" | "flagged" | "experimental" | "prototype";
const STATUS_LABEL: Record<Status, string> = {
  production: "In production",
  flagged: "Feature-flagged",
  experimental: "Experimental",
  prototype: "Development prototype",
};

function StatusTag({ status }: { status?: Status }) {
  if (!status) return null;
  return <span className={`eng-status eng-status-${status}`}>{STATUS_LABEL[status]}</span>;
}

const SEARCH_STEPS = [
  "Multi-provider candidate retrieval",
  "Structured query understanding",
  "Deterministic ranking",
  "Deduplication and evidence-based evaluation",
] as const;

const LANDMARK_CAPABILITIES = [
  "Landmark-aware, multilingual query understanding",
  "Geographic verification and visual evidence analysis",
  "View confirmation with confidence classification",
] as const;

const GEOSPATIAL: { name: string; status?: Status }[] = [
  { name: "Interactive 2D mapping" },
  { name: "Geographic search interpretation" },
  { name: "Verified map coordinates" },
  { name: "Landmark-oriented viewpoint exploration", status: "flagged" },
  { name: "3D building visualization", status: "flagged" },
  { name: "Photorealistic 3D environment", status: "prototype" },
];

const PRACTICES = [
  "Automated testing",
  "End-to-end testing",
  "Search evaluation harnesses",
  "Architecture guardrails",
  "Search diagnostics",
  "Continuous iteration",
] as const;

const WORKFLOW = [
  { stage: "Founder", detail: ["Product vision", "Design", "Strategy", "Decision-making"] },
  {
    stage: "AI-assisted engineering",
    detail: ["Claude Code agents in parallel", "Implementation", "Research", "Debugging"],
  },
  { stage: "Validation", detail: ["Testing", "Evaluation", "Product iteration"] },
  { stage: "Production", detail: ["Deployment", "Monitoring", "Continuous improvement"] },
] as const;

const STACK = [
  { group: "Application", items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Python"] },
  { group: "Infrastructure & data", items: ["Supabase", "PostgreSQL", "Vercel"] },
  { group: "AI in the product", items: ["OpenAI APIs"] },
  {
    group: "Geospatial & mapping",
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
    group: "Data & integrations",
    items: ["SerpAPI", "Wikidata", "Wikimedia Commons", "Stripe", "Resend"],
  },
  { group: "Development tools", items: ["Claude Code", "ChatGPT"] },
] as const;

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function SystemHead({ index, title, status }: { index: string; title: string; status?: Status }) {
  return (
    <div className="eng-system-head">
      <span className="eng-system-index">{index}</span>
      <h3 className="eng-system-title">{title}</h3>
      <StatusTag status={status} />
    </div>
  );
}

function Why({ children }: { children: ReactNode }) {
  return (
    <p className="eng-why">
      <span className="eng-why-label">Why it matters</span>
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
              My background spans software development, e&#8209;commerce and visual design.
              Today, I combine these disciplines to independently build AI-native products,
              including ScoutHalo.
            </p>
          </div>
          <div className="eng-hero-visual reveal-load" style={d(200)}>
            <HeroDiagram />
          </div>
        </div>

        <div className="container">
          <dl className="eng-proof reveal-load" style={d(240)}>
            {PROOF.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>
                  <a href={p.href}>{p.value}</a>
                </dd>
              </div>
            ))}
          </dl>

          <nav className="eng-hero-index reveal-load" style={d(280)} aria-label="On this page">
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
      </header>

      {/* 01 · Foundation */}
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
                My technical background comes from self-directed software development training
                on Udemy and approximately 20 hands-on projects, completed around 2023–2024.
              </p>
              <p>
                The projects covered full-stack applications, interactive interfaces and
                geospatial experiences with Leaflet. I have no engineering degree or professional
                engineering job; combined with e-commerce and visual design, this foundation is
                what lets me build AI products through an AI-native approach.{" "}
                <Link href="/about">The longer story is on About</Link>.
              </p>
            </Reveal>

            <Reveal className="eng-foundation-figure" delay={120}>
              <p className="eng-big-figure">
                <span className="eng-big-number">~20</span>
                <span className="eng-big-caption">hands-on development projects</span>
              </p>
              <p className="eng-figure-note">
                2023–2024 · self-directed, through Udemy. Learning projects, not commercial
                products.
              </p>
            </Reveal>
          </div>

          <Reveal className="eng-study" delay={80}>
            <h3 className="eng-cap-label" id="study-title">
              Areas of technical study
            </h3>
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
            <p className="eng-cap-label">Creative foundation</p>
            <p className="eng-creative-text">
              Courses in Adobe Photoshop and Adobe Premiere Pro added visual design, creative
              production and digital storytelling, which still shape how I approach product
              design, branding and user experience.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02 · Progression */}
      <section className="section eng-section" id="progression" aria-labelledby="progression-title">
        <div className="container">
          <SectionHeader
            eyebrow="02 · Progression"
            title="From technical foundations to product execution."
            titleId="progression-title"
            intro="Not a straight line: several periods overlap."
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
              {PATH.map((p) => (
                <li key={p.title} className={`eng-path-row eng-path-${p.tone}`}>
                  <div className="eng-path-meta">
                    <p className="eng-path-when">{p.when}</p>
                    <h3 className="eng-path-title">{p.title}</h3>
                    <p className="eng-path-text">
                      {p.text}
                      {p.link ? (
                        <>
                          {" "}
                          <Link href={p.link.href}>
                            {p.link.label} →
                          </Link>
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
              ))}
            </ol>
            <p className="eng-caption eng-path-caption">
              Approximate periods.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 03 · Sella */}
      <section className="section eng-section eng-sella" id="sella" aria-labelledby="sella-title">
        <div className="container">
          <SectionHeader
            eyebrow="03 · First AI product"
            title="Sella: My First AI Product"
            titleId="sella-title"
          />

          <Reveal as="article" className="eng-sella-card">
            <div className="eng-sella-top">
              <div className="eng-sella-copy">
                <div className="eng-sella-id">
                  <p className="eng-sella-name">Sella</p>
                  <p className="eng-sella-status">
                    <span className="eng-sella-badge">2026 · Functioning demonstration</span>
                  </p>
                </div>
                <p className="eng-sella-headline">AI designed to sell, not just respond.</p>
                <div className="eng-sella-text">
                  <p>
                    My interest in AI began with ChatGPT and grew in early 2026 as I followed the
                    AI-native development scene on X. Researching conversational commerce across
                    Uruguay and Argentina, I found an opening: most chatbots answered questions
                    rather than helping close sales.
                  </p>
                  <p>
                    Sella was designed to understand customer needs, recommend products and guide
                    conversations toward a purchase. I built a functioning interactive
                    demonstration and took it to potential customers directly, with demo links and
                    personalized Loom videos explaining the problem and the solution.
                  </p>
                  <p className="eng-sella-emphasis">
                    It was the first time I spotted a market opportunity, built an AI product
                    alone and put it in front of customers, and it gave me the confidence to
                    commit to ScoutHalo.
                  </p>
                </div>
              </div>

              <figure className="eng-sella-figure">
                <ol
                  className="eng-sella-flow"
                  aria-label="How a Sella conversation was designed to move"
                >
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
                <figcaption className="eng-note">
                  How a conversation was designed to move. Conceptual illustration.
                </figcaption>
              </figure>
            </div>

            <div className="eng-sella-bottom">
              <div>
                <p className="eng-cap-label">Built</p>
                <CapabilityList items={SELLA_CAPABILITIES} className="eng-cap-list-2" />
                <ul className="eng-chips eng-sella-stack" aria-label="Technology stack">
                  {SELLA_STACK.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="eng-sella-side">
                <p className="eng-sella-metric">
                  <span className="eng-sella-metric-value">
                    3<span className="eng-unit">days</span>
                  </span>
                  <span className="eng-sella-metric-label">Backend development</span>
                </p>
                <p className="eng-caption">
                  Commits dated 9–11 June 2026, overlapping ScoutHalo&apos;s focused build.
                </p>
                <dl className="eng-sella-limits">
                  <div>
                    <dt>Scope</dt>
                    <dd>
                      A demonstration, not a production platform: demo catalog, simulated checkout
                      links, no WhatsApp integration or payment processing.
                    </dd>
                  </div>
                  <div>
                    <dt>Outcome</dt>
                    <dd>Customer outreach; no paying customers or commercial results.</dd>
                  </div>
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
            eyebrow="04 · ScoutHalo"
            title="Building ScoutHalo"
            titleId="scouthalo-title"
            intro="Approximately five months of focused development, April–September 2026."
          />

          <div className="eng-scouthalo-body">
            <Reveal className="eng-prose">
              <p className="eng-lead">
                I independently built ScoutHalo, AI search for real-world places, leading its
                product strategy, creative direction, design and development through an AI-native
                engineering workflow.
              </p>
              <p>
                Underneath, it is a location intelligence platform: custom search intelligence,
                real-world evidence, visual analysis, mapping, personalization and planning tools.
                After earlier ideas and experiments, the first functioning version came together
                around August–September 2026, and it keeps evolving.
              </p>
              <p className="eng-scouthalo-stage">
                <span className="eng-cap-label">Stage</span>
                <span>
                  Live and early.{" "}
                  <Link href="/now">Status and priorities on Now</Link>.
                </span>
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
                  The founder story →
                </Link>
              </div>
            </Reveal>

            <Reveal as="figure" className="eng-product-figure" delay={120}>
              <div className="eng-product-frame">
                <Image
                  src="/images/scouthalo-home-mobile-october-2026.webp"
                  width={924}
                  height={1327}
                  sizes="(max-width: 720px) 80vw, 320px"
                  alt="ScoutHalo's homepage on a phone: “AI search for places and things to do. Describe what you need. Find the right place.” above a search box with the example “Rooftop bar with sunset views for drinks with friends in Lisbon.”"
                />
              </div>
              <figcaption className="chapter-caption">scouthalo.com, October 2026</figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 · Metrics */}
      <section className="section eng-section" id="metrics" aria-labelledby="metrics-title">
        <div className="container">
          <SectionHeader
            eyebrow="05 · By the numbers"
            title="The engineering, measured."
            titleId="metrics-title"
          />

          <div className="eng-bento">
            <Reveal className="eng-tile eng-tile-time eng-tone-halo">
              <p className="eng-tile-kicker">Independent execution</p>
              <div className="eng-time">
                <p className="eng-time-value">
                  ~5<span className="eng-unit">months</span>
                </p>
                <p className="eng-time-label">
                  of focused development, <strong>April–September 2026</strong>, by one
                  independent founder.
                </p>
              </div>
              <span className="eng-months" aria-hidden="true">
                {["Apr", "May", "Jun", "Jul", "Aug", "Sep"].map((m, i) => (
                  <span key={m} style={{ "--i": i + 1 } as CSSProperties}>
                    {m}
                  </span>
                ))}
              </span>
            </Reveal>

            <Reveal className="eng-tile eng-tile-test eng-tone-quality" delay={80}>
              <p className="eng-tile-kicker">Engineering quality</p>
              <dl className="eng-tile-stack">
                <Metric className="eng-metric-big" label="Unit test files" value="580" />
                <Metric label="End-to-end test specifications" value="105" />
              </dl>
            </Reveal>

            <Reveal className="eng-tile eng-tile-arch eng-tone-infra" delay={60}>
              <p className="eng-tile-kicker">Codebase scale</p>
              <dl className="eng-tile-row">
                <Metric label="Lines of TypeScript" value="275K+" />
                <Metric label="Application pages" value="116" />
                <Metric label="API routes" value="70" />
                <Metric label="Database tables" value="~40" />
              </dl>
              <p className="eng-tile-note">
                Scale, not a measure of quality: it shows how much was built, not how well.
              </p>
            </Reveal>

            <Reveal className="eng-tile eng-tile-agents eng-tone-halo" delay={120}>
              <p className="eng-tile-kicker">Orchestration</p>
              <dl>
                <Metric
                  label="Parallel AI coding agents in regular intensive development"
                  value={
                    <>
                      5<span className="eng-unit">occasionally 7</span>
                    </>
                  }
                />
              </dl>
              <Lanes solid={5} extra={2} className="eng-lanes" />
            </Reveal>
          </div>

          <div className="eng-bento-foot">
            <ul className="eng-legend" aria-label="Colour key">
              <li className="eng-tone-halo">Execution</li>
              <li className="eng-tone-quality">Quality</li>
              <li className="eng-tone-infra">Scale</li>
            </ul>
            <p className="eng-caption">
              Engineering figures based on an internal ScoutHalo repository audit. Development
              timeline and agent usage are founder-reported.
            </p>
          </div>
        </div>
      </section>

      {/* 06 · Systems */}
      <section className="section eng-section" id="systems" aria-labelledby="systems-title">
        <div className="container">
          <SectionHeader
            eyebrow="06 · Systems"
            title="The Systems Behind ScoutHalo"
            titleId="systems-title"
            intro="Beyond the interface, ScoutHalo combines custom-built intelligence, geospatial systems and full-stack infrastructure to make the physical world more searchable and understandable."
          />

          <div className="eng-systems">
            {/* 01 Search & ranking */}
            <Reveal as="article" className="eng-system eng-system-pipeline">
              <div>
                <SystemHead index="01" title="Search & Ranking" />
                <p className="eng-system-text">
                  A custom multi-source search architecture combining deterministic ranking,
                  AI-powered analysis, structured evidence and real-world data.
                </p>
                <Why>
                  Ranking stays repeatable and explainable, while AI judges what keywords
                  can&apos;t: whether a place actually fits. Diagnostics make it inspectable.
                </Why>
              </div>
              <ol className="eng-pipeline">
                {SEARCH_STEPS.map((s, i) => (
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
                <SystemHead index="02" title="Landmark Visibility Intelligence" />
                <p className="eng-system-text">
                  Finds locations with views of specific landmarks, combining geographic
                  information, visual analysis and source verification.
                </p>
                <p className="eng-query" aria-label="Example search">
                  <span className="eng-query-prompt" aria-hidden="true">
                    ›
                  </span>
                  Restaurants and rooftops with views of the Empire State Building
                </p>
                <Why>
                  A view can be the reason to choose a place, and listings rarely confirm it. The
                  idea came from how people discover and share places through social media.
                </Why>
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
                  <span className="eng-note">Conceptual illustration</span>
                </figcaption>
              </figure>
            </Reveal>

            {/* 03–05: open columns, no boxes */}
            <div className="eng-systems-open">
              <Reveal as="article" className="eng-open">
                <SystemHead index="03" title="Evidence & Verification" />
                <blockquote className="eng-principle">
                  <p>Intelligence is only valuable when it can be trusted.</p>
                </blockquote>
                <p className="eng-system-text">
                  Separates supported information from assumptions: claims need evidence,
                  unsupported ones are removed, and each requirement gets a confidence level.
                </p>
                <Why>
                  Ranking breakdowns and coordinate accuracy classes make each result&apos;s basis
                  visible, so it can be judged, not taken on faith.
                </Why>
              </Reveal>

              <Reveal as="article" className="eng-open" delay={80}>
                <SystemHead index="04" title="Knowledge Infrastructure" />
                <p className="eng-system-text">
                  A continuously enriched location knowledge graph with canonical identities,
                  historical evidence and automated, scheduled data acquisition.
                </p>
                <Why>
                  Places keep one identity and evidence accumulates, while coverage, quality and
                  freshness are measured, not assumed.
                </Why>
              </Reveal>

              <Reveal as="article" className="eng-open" delay={160}>
                <SystemHead index="05" title="Geospatial Reasoning" />
                <Why>
                  Many requests are spatial at heart, so geography has to be interpreted and
                  verified, not just displayed.
                </Why>
                <ul className="eng-geo-list">
                  {GEOSPATIAL.map((g) => (
                    <li key={g.name}>
                      <span>{g.name}</span>
                      <StatusTag status={g.status} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal className="eng-platform">
              <p className="eng-cap-label">Supporting product infrastructure</p>
              <p className="eng-platform-text">
                Google and email sign-in, cross-device sync with local-first persistence,
                subscriptions and payments, saved places and collections, planning, private media
                storage and account management.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 · Evaluation */}
      <section className="section eng-section" id="evidence" aria-labelledby="evidence-title">
        <div className="container">
          <SectionHeader
            eyebrow="07 · Evaluation"
            title="Engineering Through Evidence"
            titleId="evidence-title"
            intro="Building intelligent systems requires more than implementation. It requires continuous evaluation, measurable performance and an understanding of where systems succeed or fail."
          />

          <Reveal className="eng-eval">
            <div className="eng-eval-primary">
              <p className="eng-cap-label">Landmark visibility · precision</p>
              <p className="eng-eval-score">
                37<span className="eng-eval-slash">/</span>37
              </p>
              <p className="eng-eval-text">
                Correct confirmed landmark views in an internal evaluation across four cities:
                100% precision in this specific benchmark.
              </p>
              <Cells filled={37} total={37} tone="halo" />
            </div>

            <dl className="eng-eval-list">
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">88%</span>
                  <span className="eng-eval-name">Landmark visibility · recall</span>
                </dt>
                <dd>
                  <Cells filled={37} total={42} tone="halo" />
                  37 of 42 evaluated views.
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">82%</span>
                  <span className="eng-eval-name">Multilingual interpretation · precision</span>
                </dt>
                <dd>
                  <Bar value={82} tone="quality" />
                  On a held-out multilingual query interpretation test set.
                </dd>
              </div>
              <div className="eng-eval-row">
                <dt>
                  <span className="eng-eval-value">0</span>
                  <span className="eng-eval-name">Ordinary queries · misreads</span>
                </dt>
                <dd>
                  <Cells filled={0} total={253} columns={46} tone="neutral" />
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
            <ul className="eng-chips">
              {PRACTICES.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 08 · AI-native */}
      <section className="section eng-section" id="ai-native" aria-labelledby="ai-title">
        <div className="container">
          <SectionHeader
            eyebrow="08 · Method"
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
                During regular intensive development I coordinate up to five parallel AI coding
                agents in Claude Code, occasionally scaling to seven, with ChatGPT as a reasoning
                partner. I keep ownership of product direction, design decisions, system
                evaluation and quality standards.
              </p>
              <p>
                The achievement isn&apos;t the number of agents but independent execution:
                deciding what to build, splitting it into parallel work and judging what comes
                back. AI extends my ability to turn concepts into functioning systems; it
                doesn&apos;t replace product thinking.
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
                      <>
                        <Lanes solid={5} extra={2} className="eng-flow-agents" />
                        <p className="eng-flow-agents-label">
                          Up to 5 parallel agents · occasionally 7
                        </p>
                      </>
                    ) : null}
                  </li>
                ))}
              </ol>
              <p className="eng-flow-loop">Production feeds back into the next decision.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 09 · Stack */}
      <section className="section eng-section" id="stack" aria-labelledby="stack-title">
        <div className="container">
          <SectionHeader
            eyebrow="09 · Stack"
            title="Technology & Infrastructure"
            titleId="stack-title"
            intro="The third-party technologies that ScoutHalo's own systems, described above, are built on."
          />

          <Reveal>
            <dl className="eng-stack-groups">
              {STACK.map((g) => (
                <div key={g.group} className="eng-stack-group">
                  <dt>{g.group}</dt>
                  <dd>
                    <ul className="eng-chips">
                      {g.items.map((t) => (
                        <li key={t}>{t}</li>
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
              Building at the intersection of intelligence and the physical world.
            </h2>
            <p className="eng-closing-text">
              ScoutHalo brings together my technical background, commercial experience and
              creative curiosity. It is the foundation of a much larger vision for how we
              discover, understand and interact with the physical world.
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
            <nav className="eng-closing-links" aria-label="Related pages">
              <Link href="/about" className="cta-link cta-link-quiet">
                About me →
              </Link>
              <Link href="/building-scouthalo" className="cta-link cta-link-quiet">
                The ScoutHalo story →
              </Link>
              <Link href="/now" className="cta-link cta-link-quiet">
                Where things stand now →
              </Link>
            </nav>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
