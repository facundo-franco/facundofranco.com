// /engineering copy, English and Spanish.
//
// Every figure and claim here was supplied by Facundo: engineering figures
// come from an internal ScoutHalo repository audit; the timeline and agent
// counts are founder-reported. Do not add or round any number, in either
// language. Product and technology names stay as they are.
import type { ReactNode } from "react";
import Link from "next/link";
import { href, type Localized } from "@/lib/i18n";

export type Status = "production" | "flagged" | "experimental" | "prototype";

export type EngineeringCopy = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: [string, string, string]; // before, accent, after
    intro: string;
    indexLabel: string;
  };
  // The strongest evidence, shown in the hero.
  proof: { value: string; label: string; href?: string }[];
  // The sections, numbered as their eyebrows are.
  index: [string, string][];
  status: Record<Status, string>;
  diagram: {
    query: string;
    queryDetail: string;
    evidence: string;
    evidenceDetail: string;
    candidates: string;
    place: string;
    landmark: string;
  };
  foundation: {
    eyebrow: string;
    title: string;
    lead: string;
    body: ReactNode;
    bigCaption: string;
    habitsLabel: string;
    // What working through the projects alone built.
    habits: string[];
    figureNote: string;
    studyLabel: string;
    // Areas of study, grouped by layer of the stack, plus the creative courses.
    study: { layer: string; items: string[] }[];
  };
  progression: {
    eyebrow: string;
    title: string;
    intro: string;
    // Same order as PATH in the view (which holds the bars' positions).
    path: { when: string; title: string; text: string; linkLabel?: string }[];
    caption: string;
  };
  sella: {
    eyebrow: string;
    title: string;
    badge: string;
    headline: string;
    body: ReactNode;
    visit: string;
    flowLabel: string;
    flow: { step: string; text: string; simulated?: boolean }[];
    simulated: string;
    flowCaption: string;
    built: string;
    capabilities: string[];
    stackLabel: string;
    metricUnit: string;
    metricLabel: string;
    metricCaption: string;
    scope: [string, string];
    outcome: [string, string];
  };
  scouthalo: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    stageLabel: string;
    stage: ReactNode;
    visit: string;
    story: string;
  };
  metrics: {
    eyebrow: string;
    title: string;
    time: { kicker: string; unit: string; label: ReactNode };
    quality: { kicker: string; unit: string; e2e: string };
    scale: { kicker: string; loc: string; pages: string; routes: string; tables: string; note: string };
    agents: { kicker: string; label: string; occasionally: string };
    caption: string;
  };
  systems: {
    eyebrow: string;
    title: string;
    intro: string;
    why: string;
    search: { title: string; text: string; why: string; steps: string[] };
    landmark: {
      title: string;
      text: string;
      queryLabel: string;
      query: string;
      why: string;
      capabilities: string[];
      key: [string, string, string];
      note: string;
    };
    evidence: { title: string; principle: string; text: string; why: string };
    knowledge: { title: string; text: string; why: string };
    geo: { title: string; why: string; items: { name: string; status?: Status }[] };
    platformLabel: string;
    platform: string;
  };
  evaluation: {
    eyebrow: string;
    title: string;
    intro: string;
    primaryLabel: string;
    primaryText: string;
    recall: [string, string];
    multilingual: [string, string];
    misreads: [string, string];
    caption: string;
    practicesLabel: string;
    practices: string[];
  };
  method: {
    eyebrow: string;
    title: string;
    lead: string;
    body: ReactNode;
    owner: string;
    workflowLabel: string;
    workflow: { stage: string; detail: string[] }[];
    agents: string;
    loop: string;
    // The Agent Operator thesis, published on agentoperator.io. A pointer to
    // the essay, not a summary of it.
    thesis: {
      title: string;
      principle: string;
      text: ReactNode;
      read: string;
    };
    // Independent projects, separate from ScoutHalo. Only what is confirmed:
    // no claims about customers, launches or results.
    projects: Record<
      "martel" | "kyron",
      { title: string; label: string; value: string; text: string; visit: string }
    >;
  };
  stack: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: { group: string; items: string[] }[];
  };
  closing: {
    title: string;
    text: string;
    explore: string;
    connect: string;
    related: string;
    about: string;
    story: string;
    now: string;
  };
};

// Technology names: the same in both languages.
const STACK_ITEMS = {
  application: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Python"],
  infrastructure: ["Supabase", "PostgreSQL", "Vercel"],
  ai: ["OpenAI APIs"],
  geo: ["Leaflet", "MapLibre GL", "CesiumJS", "MapTiler", "OpenStreetMap", "Google Photorealistic 3D Tiles"],
  data: ["SerpAPI", "Wikidata", "Wikimedia Commons", "Stripe", "Resend"],
  tools: ["Claude Code", "ChatGPT"],
};

const en: EngineeringCopy = {
  meta: {
    title: "Engineering & Product | Facundo Franco",
    description:
      "Explore Facundo Franco's technical background, AI-native engineering approach and the custom intelligence, geospatial systems and product infrastructure behind ScoutHalo.",
  },
  hero: {
    eyebrow: "Engineering & Product",
    title: ["From software development to ", "AI-native", " engineering."],
    intro:
      "My background spans software development, e‑commerce and visual design. Today, I combine these disciplines to independently build AI-native products: first Sella, now ScoutHalo.",
    indexLabel: "On this page",
  },
  proof: [
    { value: "~5 months", label: "Focused development, Apr–Sep 2026", href: "#metrics" },
    { value: "1", label: "Independent founder" },
    { value: "580", label: "Unit test files", href: "#metrics" },
    { value: "37/37", label: "Correct confirmed landmark views, internal benchmark", href: "#evidence" },
  ],
  index: [
    ["#foundation", "Foundation"],
    ["#progression", "Progression"],
    ["#sella", "Sella"],
    ["#building-scouthalo", "ScoutHalo"],
    ["#metrics", "Numbers"],
    ["#systems", "Systems"],
    ["#evidence", "Evaluation"],
    ["#ai-native", "Method"],
    ["#stack", "Stack"],
  ],
  // "experimental" is what the supplied audit says without saying whether it
  // is feature-flagged or development-only; "prototype" is development-only.
  status: {
    production: "In production",
    flagged: "Feature-flagged",
    experimental: "Experimental",
    prototype: "Development prototype",
  },
  diagram: {
    query: "QUERY",
    queryDetail: "intent · constraints",
    evidence: "EVIDENCE",
    evidenceDetail: "sources · confidence",
    candidates: "CANDIDATES",
    place: "PLACE",
    landmark: "LANDMARK",
  },
  foundation: {
    eyebrow: "01 · Foundation",
    title: "The technical foundation.",
    lead: "Self-directed software development training on Udemy and approximately 20 hands-on projects, from 2022 to 2024: full-stack applications, interactive interfaces and geospatial experiences with Leaflet.",
    body: (
      <p>
        With no engineering degree or professional engineering job, I worked through them on my
        own. That built the discipline, persistence, problem-solving and independent learning I
        still rely on to build AI products today.{" "}
        <Link href={href("en", "/about")}>The longer story is on About</Link>.
      </p>
    ),
    bigCaption: "hands-on development projects",
    habitsLabel: "What the projects built",
    habits: ["Discipline", "Persistence", "Problem-solving", "Independent learning"],
    figureNote: "Learning projects, not commercial products.",
    studyLabel: "Areas of study",
    study: [
      { layer: "Interface", items: ["HTML & CSS", "JavaScript", "React & Next.js"] },
      { layer: "Server & data", items: ["Node.js & Express", "MongoDB", "REST APIs & GraphQL"] },
      { layer: "Cloud & place", items: ["Cloud computing", "Leaflet & geospatial apps"] },
      { layer: "Creative", items: ["Adobe Photoshop", "Adobe Premiere Pro"] },
    ],
  },
  progression: {
    eyebrow: "02 · Progression",
    title: "From technical foundations to product execution.",
    intro: "Not a straight line: several periods overlap.",
    path: [
      {
        when: "2022–2024",
        title: "Technical foundation",
        text: "Self-directed software development training and approximately 20 hands-on projects.",
      },
      {
        when: "About 1.5 years",
        title: "Commercial experience",
        text: "Professional experience in digital commerce, customer behavior and business operations.",
        linkLabel: "Operating on Mercado Libre",
      },
      {
        when: "2025",
        title: "AI exploration and product conception",
        text: "Exploring what AI could do, and writing down the idea that became ScoutHalo on 9 October 2025.",
      },
      {
        when: "Mar–Jun 2026",
        title: "Sella",
        text: "My introduction to independent AI product development: market research, a working demonstration and direct customer outreach.",
        linkLabel: "About Sella",
      },
      {
        when: "Apr–Sep 2026",
        title: "ScoutHalo",
        text: "Focused development toward the first functioning version, which keeps evolving.",
        linkLabel: "About ScoutHalo",
      },
    ],
    caption: "Approximate periods.",
  },
  // Facts as supplied: a functioning demonstration; demonstration catalog;
  // simulated checkout links; no WhatsApp integration or payment processing;
  // outreach happened, no paying customers or results.
  sella: {
    eyebrow: "03 · First AI product",
    title: "Sella, my first AI product.",
    badge: "Mar–Jun 2026 · Functioning demonstration",
    headline: "AI designed to sell, not just respond.",
    body: (
      <>
        <p>
          My interest in AI began with ChatGPT and grew through 2025. In early 2026 I followed the
          AI-native development scene on X. Researching conversational commerce across Uruguay and
          Argentina, I found an opening: most chatbots answered questions rather than helping
          close sales.
        </p>
        <p>
          Sella was designed to understand customer needs, recommend products and guide
          conversations toward a purchase. I built a functioning interactive demonstration and
          took it to potential customers directly, with demo links and personalized Loom videos
          explaining the problem and the solution.
        </p>
        <p className="eng-sella-emphasis">
          Sella was my introduction to building an AI product on my own: finding a market
          opportunity, building the product and putting it in front of customers. Its development
          overlapped with ScoutHalo&apos;s early months, and what I learned shaped my commitment
          to ScoutHalo.
        </p>
      </>
    ),
    visit: "Visit Sella ↗",
    flowLabel: "How a Sella conversation was designed to move",
    flow: [
      { step: "Understand", text: "What the customer needs" },
      { step: "Recommend", text: "Relevant products from the catalog" },
      { step: "Guide", text: "Toward a purchase decision" },
      { step: "Hand over", text: "To checkout", simulated: true },
    ],
    simulated: "Simulated",
    flowCaption: "How a conversation was designed to move. Conceptual illustration.",
    built: "Built",
    capabilities: [
      "Sales-oriented conversational AI",
      "Product recommendations from a demonstration catalog",
      "Conversation history",
      "Real-time streaming responses",
      "English and Rioplatense Spanish",
      "Simulated checkout handover",
    ],
    stackLabel: "Technology stack",
    metricUnit: "days",
    metricLabel: "Claude backend, June 2026",
    metricCaption:
      "Initial experiments from late March 2026 and a landing-page update in May, then the Claude-based backend over three days, 9–11 June.",
    scope: [
      "Scope",
      "A demonstration, not a production platform: demo catalog, simulated checkout links, no WhatsApp integration or payment processing.",
    ],
    outcome: ["Outcome", "Customer outreach; no paying customers or commercial results."],
  },
  scouthalo: {
    eyebrow: "04 · ScoutHalo",
    title: "Building ScoutHalo.",
    lead: "ScoutHalo is AI search for real-world places. I built it independently over about five months of focused development, April–September 2026, leading its product strategy, design and development.",
    body: "Underneath, it is a location intelligence platform, and the systems below are what make it work. The first functioning version came together around August–September 2026, and it keeps evolving.",
    stageLabel: "Stage",
    stage: (
      <>
        Live and early. <Link href={href("en", "/now")}>Status and priorities on Now</Link>.
      </>
    ),
    visit: "Visit ScoutHalo ↗",
    story: "The founder story →",
  },
  metrics: {
    eyebrow: "05 · By the numbers",
    title: "The engineering, measured.",
    time: {
      kicker: "Independent execution",
      unit: "months",
      label: (
        <>
          of focused development, <strong>April–September 2026</strong>, by one independent
          founder.
        </>
      ),
    },
    quality: { kicker: "Engineering quality", unit: "Unit test files", e2e: "End-to-end test specifications" },
    scale: {
      kicker: "Codebase scale",
      loc: "Lines of TypeScript",
      pages: "Application pages",
      routes: "API routes",
      tables: "Database tables",
      note: "Scale, not a measure of quality: it shows how much was built, not how well.",
    },
    agents: {
      kicker: "Orchestration",
      label: "Parallel AI coding agents in regular intensive development",
      occasionally: "occasionally 7",
    },
    caption:
      "Engineering figures based on an internal ScoutHalo repository audit. Development timeline and agent usage are founder-reported.",
  },
  systems: {
    eyebrow: "06 · Systems",
    title: "The systems behind ScoutHalo.",
    intro:
      "Beyond the interface, ScoutHalo combines custom-built intelligence, geospatial systems and full-stack infrastructure to make the physical world more searchable and understandable.",
    why: "Why it matters",
    search: {
      title: "Search and ranking",
      text: "A custom multi-source search architecture combining deterministic ranking, AI-powered analysis, structured evidence and real-world data.",
      why: "Ranking stays repeatable and explainable, while AI judges what keywords can't: whether a place actually fits. Diagnostics make it inspectable.",
      steps: [
        "Multi-provider candidate retrieval",
        "Structured query understanding",
        "Deterministic ranking",
        "Deduplication and evidence-based evaluation",
      ],
    },
    landmark: {
      title: "Landmark visibility intelligence",
      text: "Finds locations with views of specific landmarks, combining geographic information, visual analysis and source verification.",
      queryLabel: "Example search",
      query: "Restaurants and rooftops with views of the Empire State Building",
      why: "A view can be the reason to choose a place, and listings rarely confirm it. The idea came from how people discover and share places through social media.",
      capabilities: [
        "Landmark-aware, multilingual query understanding",
        "Geographic verification and visual evidence analysis",
        "View confirmation with confidence classification",
      ],
      key: ["View confirmed", "Unverified", "Obstructed"],
      note: "Conceptual illustration",
    },
    evidence: {
      title: "Evidence and verification",
      principle: "Intelligence is only valuable when it can be trusted.",
      text: "Separates supported information from assumptions: claims need evidence, unsupported ones are removed, and each requirement gets a confidence level.",
      why: "Ranking breakdowns and coordinate accuracy classes make each result's basis visible, so it can be judged, not taken on faith.",
    },
    knowledge: {
      title: "Knowledge infrastructure",
      text: "A continuously enriched location knowledge graph with canonical identities, historical evidence and automated, scheduled data acquisition.",
      why: "Places keep one identity and evidence accumulates, while coverage, quality and freshness are measured, not assumed.",
    },
    geo: {
      title: "Geospatial reasoning",
      why: "Many requests are spatial at heart, so geography has to be interpreted and verified, not just displayed.",
      items: [
        { name: "Interactive 2D mapping" },
        { name: "Geographic search interpretation" },
        { name: "Verified map coordinates" },
        { name: "Landmark-oriented viewpoint exploration", status: "flagged" },
        { name: "3D building visualization", status: "flagged" },
        { name: "Photorealistic 3D environment", status: "prototype" },
      ],
    },
    platformLabel: "Supporting product infrastructure",
    platform:
      "Google and email sign-in, cross-device sync with local-first persistence, subscriptions and payments, saved places and collections, planning, private media storage and account management.",
  },
  evaluation: {
    eyebrow: "07 · Evaluation",
    title: "Engineering through evidence.",
    intro:
      "Building intelligent systems requires more than implementation. It requires continuous evaluation, measurable performance and an understanding of where systems succeed or fail.",
    primaryLabel: "Landmark visibility · precision",
    primaryText:
      "Correct confirmed landmark views in an internal evaluation across four cities: 100% precision in this specific benchmark.",
    recall: ["Landmark visibility · recall", "37 of 42 evaluated views."],
    multilingual: [
      "Multilingual interpretation · precision",
      "On a held-out multilingual query interpretation test set.",
    ],
    misreads: [
      "Ordinary queries · misreads",
      "Landmark-query misreads across 253 ordinary queries in the evaluated dataset.",
    ],
    caption:
      "Results from internal engineering evaluations. Performance varies across locations, queries and data availability.",
    practicesLabel: "Engineering practices",
    practices: [
      "Automated testing",
      "End-to-end testing",
      "Search evaluation harnesses",
      "Architecture guardrails",
      "Search diagnostics",
      "Continuous iteration",
    ],
  },
  method: {
    eyebrow: "08 · Method",
    title: "An AI-native approach to building.",
    lead: "My development workflow combines technical knowledge, product judgment, creative direction and AI-assisted implementation.",
    body: (
      <>
        <p>
          During regular intensive development I coordinate up to five parallel AI coding agents
          in Claude Code, occasionally scaling to seven, with ChatGPT as a reasoning partner. I
          keep ownership of product direction, design decisions, system evaluation and quality
          standards.
        </p>
        <p>
          The achievement isn&apos;t the number of agents but independent execution: deciding
          what to build, splitting it into parallel work and judging what comes back. AI extends
          my ability to turn concepts into functioning systems; it doesn&apos;t replace product
          thinking.
        </p>
      </>
    ),
    owner: "Founder ownership",
    workflowLabel: "Development workflow",
    workflow: [
      { stage: "Founder", detail: ["Product vision", "Design", "Strategy", "Decision-making"] },
      {
        stage: "AI-assisted engineering",
        detail: ["Claude Code agents in parallel", "Implementation", "Research", "Debugging"],
      },
      { stage: "Validation", detail: ["Testing", "Evaluation", "Product iteration"] },
      { stage: "Production", detail: ["Deployment", "Monitoring", "Continuous improvement"] },
    ],
    agents: "Up to 5 parallel agents · occasionally 7",
    loop: "Production feeds back into the next decision.",
    thesis: {
      title: "The Agent Operator Thesis",
      principle: "The model is a commodity. The operator is not.",
      text: (
        <>
          My experience building AI-native products led me to develop a thesis around the
          emerging Agent Operator role: a discipline centered on agent orchestration, systems
          thinking, verification and execution. I began articulating it publicly in 2026 and
          discussed it in DataCamp&apos;s webinar <cite>How to Become an AI Agent Operator</cite>.
        </>
      ),
      read: "Read the Agent Operator thesis ↗",
    },
    projects: {
      martel: {
        title: "Martel",
        label: "Type",
        value: "Independent project",
        text: "An independent project exploring AI agent deployment, operational intelligence and business process automation.",
        visit: "Visit Martel ↗",
      },
      kyron: {
        title: "KYRON ONE",
        label: "Status",
        value: "Research and development",
        text: "An experimental AI forecasting and predictive intelligence research project exploring real-world intelligence, historical patterns and unconventional predictive signals.",
        visit: "Visit KYRON ONE ↗",
      },
    },
  },
  stack: {
    eyebrow: "09 · Stack",
    title: "Technology and infrastructure.",
    intro: "The third-party technologies that ScoutHalo's own systems, described above, are built on.",
    groups: [
      { group: "Application", items: STACK_ITEMS.application },
      { group: "Infrastructure & data", items: STACK_ITEMS.infrastructure },
      { group: "AI in the product", items: STACK_ITEMS.ai },
      { group: "Geospatial & mapping", items: STACK_ITEMS.geo },
      { group: "Data & integrations", items: STACK_ITEMS.data },
      { group: "Development tools", items: STACK_ITEMS.tools },
    ],
  },
  closing: {
    title: "Building at the intersection of intelligence and the physical world.",
    text: "ScoutHalo brings together my technical background, commercial experience and creative curiosity. It is the foundation of a much larger vision for how we discover, understand and interact with the physical world.",
    explore: "Explore ScoutHalo ↗",
    connect: "Connect with me",
    related: "Related pages",
    about: "About me →",
    story: "The ScoutHalo story →",
    now: "Where things stand now →",
  },
};

const es: EngineeringCopy = {
  meta: {
    title: "Ingeniería y producto | Facundo Franco",
    description:
      "La formación técnica de Facundo Franco, su enfoque de ingeniería nativo de IA y la inteligencia propia, los sistemas geoespaciales y la infraestructura de producto detrás de ScoutHalo.",
  },
  hero: {
    eyebrow: "Ingeniería y producto",
    title: ["Del desarrollo de software a la ingeniería ", "nativa de IA", "."],
    intro:
      "Mi experiencia abarca el desarrollo de software, el e‑commerce y el diseño visual. Hoy combino estas disciplinas para construir de forma independiente productos nativos de IA: primero Sella, ahora ScoutHalo.",
    indexLabel: "En esta página",
  },
  proof: [
    { value: "~5 meses", label: "De desarrollo concentrado, abr–sep 2026", href: "#metrics" },
    { value: "1", label: "Fundador independiente" },
    { value: "580", label: "Archivos de pruebas unitarias", href: "#metrics" },
    { value: "37/37", label: "Vistas de monumentos confirmadas correctamente, evaluación interna", href: "#evidence" },
  ],
  index: [
    ["#foundation", "Base"],
    ["#progression", "Recorrido"],
    ["#sella", "Sella"],
    ["#building-scouthalo", "ScoutHalo"],
    ["#metrics", "Cifras"],
    ["#systems", "Sistemas"],
    ["#evidence", "Evaluación"],
    ["#ai-native", "Método"],
    ["#stack", "Stack"],
  ],
  status: {
    production: "En producción",
    flagged: "Tras feature flag",
    experimental: "Experimental",
    prototype: "Prototipo en desarrollo",
  },
  diagram: {
    query: "CONSULTA",
    queryDetail: "intención · restricciones",
    evidence: "EVIDENCIA",
    evidenceDetail: "fuentes · confianza",
    candidates: "CANDIDATOS",
    place: "LUGAR",
    landmark: "MONUMENTO",
  },
  foundation: {
    eyebrow: "01 · Base",
    title: "La base técnica.",
    lead: "Formación autodidacta en desarrollo de software en Udemy y unos 20 proyectos prácticos, entre 2022 y 2024: aplicaciones full-stack, interfaces interactivas y experiencias geoespaciales con Leaflet.",
    body: (
      <p>
        Sin un título de ingeniería ni un trabajo profesional como ingeniero, los completé por mi
        cuenta. Eso me dio la disciplina, la perseverancia, la capacidad de resolver problemas y
        el aprendizaje autónomo en los que todavía me apoyo para construir productos de IA.{" "}
        <Link href={href("es", "/about")}>La historia completa está en Sobre mí</Link>.
      </p>
    ),
    bigCaption: "proyectos prácticos de desarrollo",
    habitsLabel: "Lo que construyeron los proyectos",
    habits: ["Disciplina", "Perseverancia", "Resolución de problemas", "Aprendizaje autónomo"],
    figureNote: "Proyectos de aprendizaje, no productos comerciales.",
    studyLabel: "Áreas de estudio",
    study: [
      { layer: "Interfaz", items: ["HTML y CSS", "JavaScript", "React y Next.js"] },
      { layer: "Servidor y datos", items: ["Node.js y Express", "MongoDB", "APIs REST y GraphQL"] },
      { layer: "Nube y geografía", items: ["Cloud computing", "Leaflet y apps geoespaciales"] },
      { layer: "Creatividad", items: ["Adobe Photoshop", "Adobe Premiere Pro"] },
    ],
  },
  progression: {
    eyebrow: "02 · Recorrido",
    title: "De la base técnica a la ejecución de producto.",
    intro: "No fue una línea recta: varias etapas se superponen.",
    path: [
      {
        when: "2022–2024",
        title: "Base técnica",
        text: "Formación autodidacta en desarrollo de software y unos 20 proyectos prácticos.",
      },
      {
        when: "Alrededor de 1,5 años",
        title: "Experiencia comercial",
        text: "Experiencia profesional en comercio digital, comportamiento de clientes y operaciones de negocio.",
        linkLabel: "Operar en Mercado Libre",
      },
      {
        when: "2025",
        title: "Exploración de la IA y concepción de producto",
        text: "Explorar lo que la IA podía hacer y anotar, el 9 de octubre de 2025, la idea que se convirtió en ScoutHalo.",
      },
      {
        when: "Mar–jun 2026",
        title: "Sella",
        text: "Mi introducción al desarrollo independiente de productos de IA: investigación de mercado, una demostración funcional y contacto directo con clientes.",
        linkLabel: "Sobre Sella",
      },
      {
        when: "Abr–sep 2026",
        title: "ScoutHalo",
        text: "Desarrollo concentrado hasta la primera versión funcional, que sigue evolucionando.",
        linkLabel: "Sobre ScoutHalo",
      },
    ],
    caption: "Períodos aproximados.",
  },
  sella: {
    eyebrow: "03 · Primer producto de IA",
    title: "Sella, mi primer producto de IA.",
    badge: "Mar–jun 2026 · Demostración funcional",
    headline: "IA diseñada para vender, no solo para responder.",
    body: (
      <>
        <p>
          Mi interés por la IA empezó con ChatGPT y creció a lo largo de 2025. A comienzos de 2026
          seguía en X la escena del desarrollo nativo de IA. Investigando el comercio conversacional en
          Uruguay y Argentina, encontré una oportunidad: la mayoría de los chatbots respondían
          preguntas en lugar de ayudar a cerrar ventas.
        </p>
        <p>
          Sella fue diseñada para entender las necesidades del cliente, recomendar productos y
          guiar la conversación hacia una compra. Construí una demostración interactiva funcional
          y la llevé directamente a potenciales clientes, con enlaces a la demo y videos
          personalizados en Loom que explicaban el problema y la solución.
        </p>
        <p className="eng-sella-emphasis">
          Sella fue mi introducción a construir un producto de IA por mi cuenta: encontrar una
          oportunidad de mercado, construir el producto y ponerlo frente a clientes. Su desarrollo
          se superpuso con los primeros meses de ScoutHalo, y lo que aprendí definió mi compromiso
          con ScoutHalo.
        </p>
      </>
    ),
    visit: "Visitar Sella ↗",
    flowLabel: "Cómo estaba diseñada para avanzar una conversación con Sella",
    flow: [
      { step: "Entender", text: "Qué necesita el cliente" },
      { step: "Recomendar", text: "Productos relevantes del catálogo" },
      { step: "Guiar", text: "Hacia una decisión de compra" },
      { step: "Derivar", text: "Al checkout", simulated: true },
    ],
    simulated: "Simulado",
    flowCaption: "Cómo estaba diseñada para avanzar una conversación. Ilustración conceptual.",
    built: "Construido",
    capabilities: [
      "IA conversacional orientada a ventas",
      "Recomendaciones de productos a partir de un catálogo de demostración",
      "Historial de conversaciones",
      "Respuestas en streaming en tiempo real",
      "Inglés y español rioplatense",
      "Derivación simulada al checkout",
    ],
    stackLabel: "Stack tecnológico",
    metricUnit: "días",
    metricLabel: "Backend con Claude, junio de 2026",
    metricCaption:
      "Primeros experimentos a fines de marzo de 2026 y una actualización de la landing page en mayo; después, el backend basado en Claude en tres días, del 9 al 11 de junio.",
    scope: [
      "Alcance",
      "Una demostración, no una plataforma en producción: catálogo de demostración, enlaces de checkout simulados, sin integración con WhatsApp ni procesamiento de pagos.",
    ],
    outcome: ["Resultado", "Contacto con clientes; sin clientes de pago ni resultados comerciales."],
  },
  scouthalo: {
    eyebrow: "04 · ScoutHalo",
    title: "Creando ScoutHalo.",
    lead: "ScoutHalo es búsqueda con IA de lugares reales. Lo construí de forma independiente durante unos cinco meses de desarrollo concentrado, de abril a septiembre de 2026, liderando su estrategia de producto, su diseño y su desarrollo.",
    body: "Por dentro, es una plataforma de inteligencia de ubicación, y los sistemas que se describen más abajo son los que la hacen funcionar. La primera versión funcional estuvo lista alrededor de agosto–septiembre de 2026, y sigue evolucionando.",
    stageLabel: "Etapa",
    stage: (
      <>
        En funcionamiento y en una etapa temprana.{" "}
        <Link href={href("es", "/now")}>Estado y prioridades en Ahora</Link>.
      </>
    ),
    visit: "Visitar ScoutHalo ↗",
    story: "La historia del fundador →",
  },
  metrics: {
    eyebrow: "05 · En cifras",
    title: "La ingeniería, medida.",
    time: {
      kicker: "Ejecución independiente",
      unit: "meses",
      label: (
        <>
          de desarrollo concentrado, <strong>de abril a septiembre de 2026</strong>, a cargo de un
          fundador independiente.
        </>
      ),
    },
    quality: {
      kicker: "Calidad de ingeniería",
      unit: "Archivos de pruebas unitarias",
      e2e: "Especificaciones de pruebas end-to-end",
    },
    scale: {
      kicker: "Escala del código",
      loc: "Líneas de TypeScript",
      pages: "Páginas de la aplicación",
      routes: "Rutas de API",
      tables: "Tablas de base de datos",
      note: "Escala, no una medida de calidad: muestra cuánto se construyó, no qué tan bien.",
    },
    agents: {
      kicker: "Orquestación",
      label: "Agentes de programación con IA en paralelo durante el desarrollo intensivo habitual",
      occasionally: "en ocasiones 7",
    },
    caption:
      "Cifras de ingeniería basadas en una auditoría interna del repositorio de ScoutHalo. La cronología de desarrollo y el uso de agentes son datos informados por el fundador.",
  },
  systems: {
    eyebrow: "06 · Sistemas",
    title: "Los sistemas detrás de ScoutHalo.",
    intro:
      "Más allá de la interfaz, ScoutHalo combina inteligencia desarrollada a medida, sistemas geoespaciales e infraestructura full-stack para que el mundo físico sea más fácil de buscar y de entender.",
    why: "Por qué importa",
    search: {
      title: "Búsqueda y ranking",
      text: "Una arquitectura de búsqueda multifuente propia que combina ranking determinístico, análisis con IA, evidencia estructurada y datos del mundo real.",
      why: "El ranking es reproducible y explicable, mientras la IA evalúa lo que las palabras clave no pueden: si un lugar realmente encaja. Las herramientas de diagnóstico permiten inspeccionarlo.",
      steps: [
        "Recuperación de candidatos de múltiples proveedores",
        "Comprensión estructurada de la consulta",
        "Ranking determinístico",
        "Deduplicación y evaluación basada en evidencia",
      ],
    },
    landmark: {
      title: "Inteligencia de visibilidad de monumentos",
      text: "Encuentra lugares con vistas a monumentos específicos, combinando información geográfica, análisis visual y verificación de fuentes.",
      queryLabel: "Ejemplo de búsqueda",
      query: "Restaurantes y terrazas con vista al Empire State Building",
      why: "Una vista puede ser el motivo para elegir un lugar, y los listados rara vez lo confirman. La idea surgió de cómo la gente descubre y comparte lugares en redes sociales.",
      capabilities: [
        "Comprensión multilingüe de consultas que reconoce monumentos",
        "Verificación geográfica y análisis de evidencia visual",
        "Confirmación de vistas con clasificación de confianza",
      ],
      key: ["Vista confirmada", "Sin verificar", "Obstruida"],
      note: "Ilustración conceptual",
    },
    evidence: {
      title: "Evidencia y verificación",
      principle: "La inteligencia solo tiene valor cuando se puede confiar en ella.",
      text: "Separa la información respaldada de las suposiciones: las afirmaciones necesitan evidencia, las que no la tienen se eliminan y cada requisito recibe un nivel de confianza.",
      why: "El desglose del ranking y las clases de precisión de las coordenadas hacen visible en qué se basa cada resultado, para que pueda evaluarse y no tomarse como un acto de fe.",
    },
    knowledge: {
      title: "Infraestructura de conocimiento",
      text: "Un grafo de conocimiento de ubicaciones que se enriquece continuamente, con identidades canónicas, evidencia histórica y adquisición de datos automatizada y programada.",
      why: "Cada lugar conserva una única identidad y la evidencia se acumula, mientras la cobertura, la calidad y la actualización se miden en lugar de suponerse.",
    },
    geo: {
      title: "Razonamiento geoespacial",
      why: "Muchas búsquedas son espaciales en esencia, así que la geografía tiene que interpretarse y verificarse, no solo mostrarse.",
      items: [
        { name: "Mapas 2D interactivos" },
        { name: "Interpretación geográfica de búsquedas" },
        { name: "Coordenadas verificadas en el mapa" },
        { name: "Exploración de miradores orientada a monumentos", status: "flagged" },
        { name: "Visualización de edificios en 3D", status: "flagged" },
        { name: "Entorno 3D fotorrealista", status: "prototype" },
      ],
    },
    platformLabel: "Infraestructura de producto",
    platform:
      "Inicio de sesión con Google y email, sincronización entre dispositivos con persistencia local-first, suscripciones y pagos, lugares guardados y colecciones, planificación, almacenamiento privado de archivos y gestión de cuenta.",
  },
  evaluation: {
    eyebrow: "07 · Evaluación",
    title: "Ingeniería basada en evidencia.",
    intro:
      "Construir sistemas inteligentes requiere más que implementarlos. Requiere evaluación continua, rendimiento medible y entender dónde los sistemas aciertan o fallan.",
    primaryLabel: "Visibilidad de monumentos · precisión",
    primaryText:
      "Vistas de monumentos confirmadas correctamente en una evaluación interna en cuatro ciudades: 100% de precisión en esta evaluación específica.",
    recall: ["Visibilidad de monumentos · exhaustividad", "37 de 42 vistas evaluadas."],
    multilingual: [
      "Interpretación multilingüe · precisión",
      "Sobre un conjunto de prueba reservado de interpretación de consultas multilingües.",
    ],
    misreads: [
      "Consultas comunes · interpretaciones erróneas",
      "Consultas interpretadas erróneamente como búsquedas de monumentos, entre 253 consultas comunes del conjunto evaluado.",
    ],
    caption:
      "Resultados de evaluaciones internas de ingeniería. El rendimiento varía según la ubicación, la consulta y la disponibilidad de datos.",
    practicesLabel: "Prácticas de ingeniería",
    practices: [
      "Pruebas automatizadas",
      "Pruebas end-to-end",
      "Entornos de evaluación de búsqueda",
      "Salvaguardas de arquitectura",
      "Diagnóstico de búsqueda",
      "Iteración continua",
    ],
  },
  method: {
    eyebrow: "08 · Método",
    title: "Un enfoque nativo de IA para construir.",
    lead: "Mi flujo de desarrollo combina conocimiento técnico, criterio de producto, dirección creativa e implementación asistida por IA.",
    body: (
      <>
        <p>
          Durante el desarrollo intensivo habitual coordino hasta cinco agentes de programación con
          IA en paralelo en Claude Code, y en ocasiones hasta siete, con ChatGPT como compañero de
          razonamiento. Mantengo la responsabilidad sobre la dirección del producto, las
          decisiones de diseño, la evaluación de los sistemas y los estándares de calidad.
        </p>
        <p>
          El logro no es la cantidad de agentes, sino la ejecución independiente: decidir qué
          construir, dividirlo en trabajo paralelo y evaluar lo que vuelve. La IA amplía mi
          capacidad de convertir conceptos en sistemas funcionales; no reemplaza el pensamiento de
          producto.
        </p>
      </>
    ),
    owner: "Responsabilidad del fundador",
    workflowLabel: "Flujo de desarrollo",
    workflow: [
      { stage: "Fundador", detail: ["Visión de producto", "Diseño", "Estrategia", "Toma de decisiones"] },
      {
        stage: "Ingeniería asistida por IA",
        detail: ["Agentes de Claude Code en paralelo", "Implementación", "Investigación", "Depuración"],
      },
      { stage: "Validación", detail: ["Pruebas", "Evaluación", "Iteración de producto"] },
      { stage: "Producción", detail: ["Despliegue", "Monitoreo", "Mejora continua"] },
    ],
    agents: "Hasta 5 agentes en paralelo · en ocasiones 7",
    loop: "Lo que pasa en producción informa la siguiente decisión.",
    thesis: {
      title: "La tesis del Agent Operator",
      principle: "El modelo es un commodity. El operador no.",
      text: (
        <>
          Mi experiencia construyendo productos nativos de IA me llevó a desarrollar una tesis
          sobre el rol emergente del Agent Operator: una disciplina centrada en la orquestación de
          agentes, el pensamiento sistémico, la verificación y la ejecución. Empecé a articularla
          públicamente en 2026 y hablé de ella en el webinar de DataCamp{" "}
          <cite lang="en">How to Become an AI Agent Operator</cite>.
        </>
      ),
      read: "Leer la tesis del Agent Operator ↗",
    },
    projects: {
      martel: {
        title: "Martel",
        label: "Tipo",
        value: "Proyecto independiente",
        text: "Un proyecto independiente que explora el despliegue de agentes de IA, la inteligencia operativa y la automatización de procesos de negocio.",
        visit: "Visitar Martel ↗",
      },
      kyron: {
        title: "KYRON ONE",
        label: "Estado",
        value: "Investigación y desarrollo",
        text: "Un proyecto experimental de investigación en pronóstico con IA e inteligencia predictiva que explora la inteligencia del mundo real, los patrones históricos y las señales predictivas no convencionales.",
        visit: "Visitar KYRON ONE ↗",
      },
    },
  },
  stack: {
    eyebrow: "09 · Stack",
    title: "Tecnología e infraestructura.",
    intro: "Las tecnologías de terceros sobre las que se construyen los sistemas propios de ScoutHalo descritos arriba.",
    groups: [
      { group: "Aplicación", items: STACK_ITEMS.application },
      { group: "Infraestructura y datos", items: STACK_ITEMS.infrastructure },
      { group: "IA en el producto", items: STACK_ITEMS.ai },
      { group: "Geoespacial y mapas", items: STACK_ITEMS.geo },
      { group: "Datos e integraciones", items: STACK_ITEMS.data },
      { group: "Herramientas de desarrollo", items: STACK_ITEMS.tools },
    ],
  },
  closing: {
    title: "Construyendo en la intersección entre la inteligencia y el mundo físico.",
    text: "ScoutHalo reúne mi formación técnica, mi experiencia comercial y mi curiosidad creativa. Es la base de una visión mucho más amplia sobre cómo descubrimos, entendemos e interactuamos con el mundo físico.",
    explore: "Explorar ScoutHalo ↗",
    connect: "Contáctame",
    related: "Páginas relacionadas",
    about: "Sobre mí →",
    story: "La historia de ScoutHalo →",
    now: "Dónde estamos ahora →",
  },
};

export const engineering: Localized<EngineeringCopy> = { en, es };
