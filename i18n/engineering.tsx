// /engineering copy, English and Spanish.
//
// ScoutHalo figures and descriptions were checked against its repository on
// 26 Dec 2026 (lines: .ts and .tsx under src, tests included); the timeline is
// founder-reported. KYRON ONE, Sella and Agent Operator are described as their
// own sites and repositories describe them (Dec 2026). Do not add or round any
// number, in either language. Product and technology names stay as they are.
import type { Localized } from "@/lib/i18n";

type Item = { title: string; text: string };
type Figure = { value: string; label: string };

export type EngineeringCopy = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: [string, string, string]; // before, accent, after
    intro: string;
    indexLabel: string;
    index: [string, string][];
  };
  scouthalo: {
    eyebrow: string;
    lead: string;
    stage: string;
    visit: string;
    story: string;
    capture: { alt: string; caption: string; captionWide: string };
    proof: Figure[];
    proofNote: string;
    systems: { title: string; items: Item[] };
    architecture: { title: string; rows: { term: string; detail: string }[] };
  };
  kyron: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Item[];
    status: [string, string];
    visit: string;
    alt: string;
    caption: string;
  };
  sella: {
    eyebrow: string;
    headline: string;
    text: string;
    facts: [string, string][];
    visit: string;
    alt: string;
  };
  method: {
    eyebrow: string;
    title: string;
    lead: string;
    workflowLabel: string;
    workflow: Item[];
    foundation: { title: string; body: string[] };
    martel: { label: string; text: string; visit: string };
  };
  // Agent Operator, as agentoperator.io describes itself (26 Dec 2026): an
  // introduction to it, not a copy of that site.
  agentOperator: {
    eyebrow: string;
    tagline: [string, string, string]; // before, italic, after
    lead: string;
    visit: string;
    read: string;
    alt: string;
    pillarsLabel: string;
    pillars: (Item & { status: string })[];
    origin: { title: string; text: string; alt: string; timeline: [string, string][]; talk: string };
    thesis: { label: string; intro: string; title: string };
    // Shown only once lib/site.ts has the articles' URLs.
    posts: { label: string; linkedin: string; x: string };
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
const STACK = {
  application: "TypeScript, Next.js, React, Tailwind CSS, Supabase, PostgreSQL, Vercel, Stripe, Resend",
  intelligence: "OpenAI APIs, SerpAPI, Wikidata, Wikimedia Commons",
  geo: "Leaflet, MapLibre GL, CesiumJS, MapTiler, OpenStreetMap, Google Photorealistic 3D Tiles",
  sella: "JavaScript, Node.js, Express, OpenAI API, Anthropic Claude",
};

const en: EngineeringCopy = {
  meta: {
    title: "Engineering & Product | Facundo Franco",
    description:
      "How Facundo Franco builds AI-native products: ScoutHalo, his company, with its search, evidence and geospatial systems, plus KYRON ONE, Sella and Agent Operator.",
  },
  hero: {
    eyebrow: "Engineering & Product",
    title: ["I build ", "AI‑native", " products, end to end."],
    intro:
      "I'm the founder and CEO of ScoutHalo, the AI-powered discovery platform for real-world places. I lead its product, design and engineering, directing AI coding agents from first idea to production.",
    indexLabel: "On this page",
    index: [
      ["#building-scouthalo", "ScoutHalo"],
      ["#kyron", "KYRON ONE"],
      ["#agent-operator", "Agent Operator"],
      ["#sella", "Sella"],
      ["#ai-native", "Approach"],
    ],
  },
  scouthalo: {
    eyebrow: "My company",
    lead: "Describe what you need, and ScoutHalo finds real places, checks each requirement against evidence, and tells you what it could and couldn't confirm.",
    stage: "Live, and early",
    visit: "Visit ScoutHalo ↗",
    story: "The founder story →",
    capture: {
      alt: "ScoutHalo showing a search for rooftop bars in Dubai on a 3D satellite map with approximate building shapes.",
      caption: "Rooftop bars in Dubai, on ScoutHalo's 3D map. Buildings are approximate shapes, not the view from a place.",
      captionWide: "Each requirement in the list reads confirmed or not confirmed.",
    },
    proof: [
      { value: "~5 months", label: "Focused development by one founder, April–September 2026" },
      { value: "116", label: "Pages" },
      { value: "71", label: "API routes" },
      { value: "~40", label: "Database tables" },
      { value: "275K+", label: "Lines of TypeScript, tests included" },
    ],
    proofNote: "Counted in the repository, December 2026. The figures describe scope, not quality. The timeline is founder-reported.",
    systems: {
      title: "Core systems",
      items: [
        {
          title: "Search intelligence",
          text: "Parses a request into place type, location and constraints, then retrieves candidates from several sources. Deterministic rules set the ranking, informed by AI photo scoring when a request is about looks.",
        },
        {
          title: "Evidence verification",
          text: "Checks each requirement against the place's listing data and marks it confirmed or not confirmed. A customer review can only make it likely. Unsupported claims are removed.",
        },
        {
          title: "Geospatial reasoning",
          text: "Resolves locations, verifies coordinates and filters out places outside the search area. The 3D map is live behind a feature flag; photorealistic 3D is a prototype.",
        },
        {
          title: "Knowledge graph",
          text: "Keeps one record per place. Scheduled jobs, behind feature flags, add evidence and track its coverage and freshness. Live search doesn't depend on it.",
        },
      ],
    },
    architecture: {
      title: "Architecture",
      rows: [
        {
          term: "Product",
          detail:
            "Google and email sign-in, local-first sync across devices, subscriptions and payments, saved places, collections, planning and private media.",
        },
        { term: "Application", detail: STACK.application },
        { term: "Intelligence", detail: STACK.intelligence },
        { term: "Geospatial", detail: STACK.geo },
      ],
    },
  },
  kyron: {
    eyebrow: "Independent product",
    title: "Private predictive intelligence.",
    lead: "An emerging platform that puts a question about the future beside its evidence, and answers with a probability, its range and its sources. Forecasting is experimental.",
    items: [
      {
        title: "Forecast Lab",
        text: "Four stages take a question from input to forecast. Once issued, a forecast is sealed.",
      },
      {
        title: "Intelligence Library",
        text: "Captures documents, web pages and notes, and searches them down to the passage. An updated page or note keeps its earlier versions, and each quotation opens the text it came from.",
      },
      {
        title: "Evidence retrieval",
        text: "Official European Central Bank figures, Wikipedia on request, and exact passages from the Library.",
      },
      {
        title: "Probabilistic forecasting",
        text: "Each question is forecast three ways: evidence alone, with symbolic signals (numerology or astrology), and with a randomized control.",
      },
      {
        title: "Historical evaluation",
        text: "Backtested on past exchange rates, inflation, unemployment and bond yields, using only what was known then. Symbolic signals did not improve the forecasts.",
      },
      {
        title: "Private access",
        text: "Invitation-only, with two-factor authentication. Members can't see each other's records.",
      },
    ],
    status: ["Status", "Private access, in active development. AI reasoning isn't available yet."],
    visit: "Visit KYRON ONE ↗",
    alt: "KYRON ONE's Forecast Lab preview: the stages Input, Intelligence, Calculation and Forecast above a diagram that places a geopolitics question on a three-month horizon.",
    caption: "The Forecast Lab's public preview. An example question, not a live prediction.",
  },
  sella: {
    eyebrow: "My first AI product",
    headline: "AI designed to sell, not just respond.",
    text: "A conversational sales assistant for e-commerce. I researched the market, built a working demonstration on my own and took it directly to potential customers. What I learned shaped how I build ScoutHalo.",
    facts: [
      [
        "Built",
        "Product recommendations, conversation history and streaming replies, in English and Rioplatense Spanish. The Claude backend took three days.",
      ],
      ["Technology", STACK.sella],
      [
        "Status",
        "A functioning demonstration, March–June 2026: demo catalog, simulated checkout, no WhatsApp or payments. It had no paying customers.",
      ],
    ],
    visit: "Visit Sella ↗",
    alt: "The Sella demo chat for a demonstration clothing store, asking “How can I help?” with two example requests.",
  },
  method: {
    eyebrow: "Engineering approach",
    title: "The agents implement. I\u00a0decide, and I\u00a0verify.",
    lead: "I orchestrate several Claude Code agents in parallel, each with a clearly bounded task, with ChatGPT as a reasoning partner. The architectural decisions stay with me, and so does systematic verification: reviews, automated tests and search evaluations.",
    workflowLabel: "Development workflow",
    workflow: [
      { title: "Direct", text: "Product vision, design, strategy and the final decision." },
      { title: "Orchestrate", text: "Parallel agents for research, implementation and debugging." },
      { title: "Evaluate", text: "Automated tests, search evaluations and architecture guardrails." },
      { title: "Ship", text: "Deploy, monitor, and feed what happens into the next decision." },
    ],
    foundation: {
      title: "Technical foundation",
      body: [
        "Between 2022 and 2024, I pursued independent software development training through Udemy, completing approximately 20 hands-on projects across HTML, CSS, JavaScript, React, Next.js, Node.js, Express, MongoDB, REST APIs, GraphQL and geospatial applications with Leaflet.",
        "This technical foundation, combined with my experience in e‑commerce operations and visual design, shaped my approach to AI-native product development.",
      ],
    },
    martel: {
      label: "Also",
      text: "An independent project exploring AI agent deployment inside business operations.",
      visit: "Martel ↗",
    },
  },
  agentOperator: {
    eyebrow: "My independent initiative",
    tagline: ["The discipline of ", "building", " with AI."],
    lead: "An independent research and education initiative on AI-native engineering, agent orchestration and human accountability: how people direct the agents that build software, and answer for the result.",
    visit: "Visit Agent Operator ↗",
    read: "Read the thesis ↗",
    alt: "Engraving-style illustration of a person seen from behind, arms outstretched, at the center of a loop. Five lines arc overhead through five geometric solids; below, the same solids return in teal outline, set against a measuring scale. One is sent back around along a dotted line.",
    pillarsLabel: "The three pillars of Agent Operator",
    pillars: [
      {
        title: "Research",
        text: "How the relationship between human judgment, software development and autonomous agents is changing.",
        status: "Published: a thesis and its ScoutHalo case study",
      },
      {
        title: "Methodology",
        text: "Practical frameworks for directing, orchestrating and verifying the work of AI agents.",
        status: "Published: a seven-step working method",
      },
      {
        title: "Education",
        text: "How people and organizations can develop the skills to build well with AI.",
        status: "A future direction: no courses or programs yet",
      },
    ],
    origin: {
      title: "It grew out of building ScoutHalo.",
      text: "What to delegate, how to verify it and who answers for the result were everyday questions in that work. Agent Operator studies them in the open, and its method emerged from that build.",
      alt: "Engraving-style illustration in three stages joined by a teal line: a person building by hand at a desk, the same person guiding one geometric solid that lifts a beam, and finally directing five solids at once as they raise a tower.",
      timeline: [
        ["Apr 2026", "I start writing publicly about the role, as ScoutHalo's focused development begins."],
        ["May 2026", "The first version of agentoperator.io."],
        ["Sep 2026", "My first public talk, a DataCamp webinar on becoming an AI agent operator."],
      ],
      talk: "About the talk",
    },
    thesis: { label: "Dec 2026", intro: "The thesis is published:", title: "The model is a commodity. The operator is not." },
    posts: { label: "Also published on", linkedin: "LinkedIn ↗", x: "X ↗" },
  },
  closing: {
    title: "Making the physical world searchable.",
    text: "ScoutHalo is my company and my full-time focus: the foundation of a much larger vision for how people discover and understand real places.",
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
      "Cómo Facundo Franco construye productos nativos de IA: ScoutHalo, su empresa, y sus sistemas de búsqueda, evidencia y geografía, además de KYRON ONE, Sella y Agent Operator.",
  },
  hero: {
    eyebrow: "Ingeniería y producto",
    title: ["Construyo productos ", "nativos de IA", ", de principio a fin."],
    intro:
      "Soy el fundador y CEO de ScoutHalo, la plataforma impulsada por IA para descubrir lugares reales. Lidero su producto, su diseño y su ingeniería, dirigiendo agentes de programación con IA desde la primera idea hasta producción.",
    indexLabel: "En esta página",
    index: [
      ["#building-scouthalo", "ScoutHalo"],
      ["#kyron", "KYRON ONE"],
      ["#agent-operator", "Agent Operator"],
      ["#sella", "Sella"],
      ["#ai-native", "Enfoque"],
    ],
  },
  scouthalo: {
    eyebrow: "Mi empresa",
    lead: "Describe lo que necesitas y ScoutHalo encuentra lugares reales, contrasta cada requisito con evidencia y te dice qué pudo confirmar y qué no.",
    stage: "En funcionamiento, en etapa temprana",
    visit: "Visitar ScoutHalo ↗",
    story: "La historia del fundador →",
    capture: {
      alt: "ScoutHalo muestra una búsqueda de bares en azoteas de Dubái sobre un mapa satelital en 3D con edificios de formas aproximadas.",
      caption: "Bares en azoteas de Dubái, en el mapa 3D de ScoutHalo. Los edificios son formas aproximadas, no la vista desde un lugar.",
      captionWide: "Cada requisito de la lista figura como confirmado o no confirmado.",
    },
    proof: [
      { value: "~5 meses", label: "Desarrollo concentrado de un solo fundador, de abril a septiembre de 2026" },
      { value: "116", label: "Páginas" },
      { value: "71", label: "Rutas de API" },
      { value: "~40", label: "Tablas de base de datos" },
      { value: "275K+", label: "Líneas de TypeScript, pruebas incluidas" },
    ],
    proofNote: "Recuento del repositorio, diciembre de 2026. Las cifras describen el alcance, no la calidad. La cronología es un dato informado por el fundador.",
    systems: {
      title: "Sistemas principales",
      items: [
        {
          title: "Inteligencia de búsqueda",
          text: "Descompone cada consulta en tipo de lugar, ubicación y restricciones, y recupera candidatos de varias fuentes. El orden lo definen reglas determinísticas, con puntuación de fotos por IA cuando la consulta trata de lo visual.",
        },
        {
          title: "Verificación de evidencia",
          text: "Contrasta cada requisito con los datos de la ficha del lugar y lo marca como confirmado o no confirmado. Una reseña solo puede hacerlo probable. Las afirmaciones sin respaldo se eliminan.",
        },
        {
          title: "Razonamiento geoespacial",
          text: "Resuelve ubicaciones, verifica coordenadas y descarta lugares fuera del área de búsqueda. El mapa 3D está en funcionamiento tras un feature flag; el 3D fotorrealista es un prototipo.",
        },
        {
          title: "Grafo de conocimiento",
          text: "Mantiene un único registro por lugar. Tareas programadas, tras feature flags, suman evidencia y miden su cobertura y actualización. La búsqueda en vivo no depende de él.",
        },
      ],
    },
    architecture: {
      title: "Arquitectura",
      rows: [
        {
          term: "Producto",
          detail:
            "Inicio de sesión con Google y email, sincronización local-first entre dispositivos, suscripciones y pagos, lugares guardados, colecciones, planificación y archivos privados.",
        },
        { term: "Aplicación", detail: STACK.application },
        { term: "Inteligencia", detail: STACK.intelligence },
        { term: "Geoespacial", detail: STACK.geo },
      ],
    },
  },
  kyron: {
    eyebrow: "Producto independiente",
    title: "Inteligencia predictiva privada.",
    lead: "Una plataforma emergente que pone una pregunta sobre el futuro junto a su evidencia y responde con una probabilidad, su rango y sus fuentes. Los pronósticos son experimentales.",
    items: [
      {
        title: "Forecast Lab",
        text: "Cuatro etapas llevan una pregunta desde su formulación hasta el pronóstico. Una vez emitido, queda sellado.",
      },
      {
        title: "Intelligence Library",
        text: "Captura documentos, páginas web y notas, y busca en ellos hasta el pasaje exacto. Una página o nota actualizada conserva sus versiones anteriores, y cada cita abre el texto del que proviene.",
      },
      {
        title: "Recuperación de evidencia",
        text: "Cifras oficiales del Banco Central Europeo, Wikipedia a pedido y pasajes exactos de la biblioteca.",
      },
      {
        title: "Pronóstico probabilístico",
        text: "Cada pregunta se pronostica de tres formas: solo con evidencia, con señales simbólicas (numerología o astrología) y con un control aleatorio.",
      },
      {
        title: "Evaluación histórica",
        text: "Probado con datos pasados de tipos de cambio, inflación, desempleo y rendimientos de bonos, usando solo lo que se sabía entonces. Las señales simbólicas no mejoraron los pronósticos.",
      },
      {
        title: "Acceso privado",
        text: "Solo por invitación, con autenticación de dos factores. Ningún miembro puede ver los registros de otro.",
      },
    ],
    status: ["Estado", "Acceso privado, en desarrollo activo. El razonamiento con IA todavía no está disponible."],
    visit: "Visitar KYRON ONE ↗",
    alt: "Vista previa del Forecast Lab de KYRON ONE, en inglés: las etapas Input, Intelligence, Calculation y Forecast sobre un diagrama que ubica una pregunta de geopolítica en un horizonte de tres meses.",
    caption: "La vista previa pública del Forecast Lab. Una pregunta de ejemplo, no una predicción real.",
  },
  sella: {
    eyebrow: "Mi primer producto de IA",
    headline: "IA diseñada para vender, no solo para responder.",
    text: "Un asistente de ventas conversacional para e-commerce. Investigué el mercado, construí por mi cuenta una demostración funcional y la llevé directamente a potenciales clientes. Lo que aprendí definió cómo construyo ScoutHalo.",
    facts: [
      [
        "Construido",
        "Recomendaciones de productos, historial de conversaciones y respuestas en streaming, en inglés y español rioplatense. El backend con Claude llevó tres días.",
      ],
      ["Tecnología", STACK.sella],
      [
        "Estado",
        "Una demostración funcional, de marzo a junio de 2026: catálogo de demostración, checkout simulado, sin WhatsApp ni pagos. No tuvo clientes de pago.",
      ],
    ],
    visit: "Visitar Sella ↗",
    alt: "El chat de demostración de Sella para una tienda de ropa ficticia, que pregunta “¿En qué te ayudo?” con dos pedidos de ejemplo.",
  },
  method: {
    eyebrow: "Enfoque de ingeniería",
    title: "Los agentes implementan. Yo\u00a0decido y\u00a0verifico.",
    lead: "Orquesto varios agentes de Claude Code en paralelo, cada uno con una tarea bien delimitada, con ChatGPT como compañero de razonamiento. Las decisiones de arquitectura quedan en mis manos, y también la verificación sistemática: revisiones, pruebas automatizadas y evaluaciones de búsqueda.",
    workflowLabel: "Flujo de desarrollo",
    workflow: [
      { title: "Dirigir", text: "Visión de producto, diseño, estrategia y la decisión final." },
      { title: "Orquestar", text: "Agentes en paralelo para investigar, implementar y depurar." },
      { title: "Evaluar", text: "Pruebas automatizadas, evaluaciones de búsqueda y salvaguardas de arquitectura." },
      { title: "Lanzar", text: "Desplegar, monitorear y llevar lo aprendido a la siguiente decisión." },
    ],
    foundation: {
      title: "Base técnica",
      body: [
        "Entre 2022 y 2024 me formé de manera independiente en desarrollo de software a través de Udemy y completé aproximadamente 20 proyectos prácticos con HTML, CSS, JavaScript, React, Next.js, Node.js, Express, MongoDB, APIs REST, GraphQL y aplicaciones geoespaciales con Leaflet.",
        "Esta base técnica, combinada con mi experiencia en operaciones de e‑commerce y diseño visual, definió mi enfoque del desarrollo de productos nativos de IA.",
      ],
    },
    martel: {
      label: "También",
      text: "Un proyecto independiente que explora el despliegue de agentes de IA en las operaciones de una empresa.",
      visit: "Martel ↗",
    },
  },
  agentOperator: {
    eyebrow: "Mi iniciativa independiente",
    tagline: ["La disciplina de ", "construir", " con IA."],
    lead: "Una iniciativa independiente de investigación y educación sobre ingeniería nativa de IA, orquestación de agentes y responsabilidad humana: cómo las personas dirigen a los agentes que construyen software y responden por el resultado.",
    visit: "Visitar Agent Operator ↗",
    read: "Leer la tesis (en inglés) ↗",
    alt: "Ilustración de estilo grabado: una persona de espaldas, con los brazos abiertos, en el centro de un circuito. Cinco líneas se arquean por encima a través de cinco sólidos geométricos; abajo, los mismos sólidos vuelven en contorno verde azulado, sobre una escala de medición. Uno regresa al inicio por una línea de puntos.",
    pillarsLabel: "Los tres pilares de Agent Operator",
    pillars: [
      {
        title: "Investigación",
        text: "Cómo cambia la relación entre el criterio humano, el desarrollo de software y los agentes autónomos.",
        status: "Publicado: una tesis y su caso de estudio, ScoutHalo",
      },
      {
        title: "Metodología",
        text: "Marcos prácticos para dirigir, orquestar y verificar el trabajo de los agentes de IA.",
        status: "Publicado: un método de trabajo en siete pasos",
      },
      {
        title: "Educación",
        text: "Cómo las personas y las organizaciones pueden desarrollar las habilidades para construir bien con IA.",
        status: "Una dirección futura: todavía no hay cursos ni programas",
      },
    ],
    origin: {
      title: "Nació de construir ScoutHalo.",
      text: "Qué delegar, cómo verificarlo y quién responde por el resultado eran preguntas cotidianas en ese trabajo. Agent Operator las estudia en público, y su método surgió de esa experiencia.",
      alt: "Ilustración de estilo grabado en tres etapas unidas por una línea verde azulada: una persona construye a mano en un escritorio, la misma persona guía un sólido geométrico que levanta una viga y, por último, dirige cinco sólidos a la vez mientras elevan una torre.",
      timeline: [
        ["Abr 2026", "Empiezo a escribir en público sobre el rol, al comenzar el desarrollo concentrado de ScoutHalo."],
        ["May 2026", "La primera versión de agentoperator.io."],
        ["Sep 2026", "Mi primera charla pública, un webinar de DataCamp sobre cómo convertirse en operador de agentes de IA."],
      ],
      talk: "Sobre la charla",
    },
    thesis: { label: "Dic 2026", intro: "Se publica la tesis:", title: "El modelo es un commodity. El operador no." },
    posts: { label: "También publicado en", linkedin: "LinkedIn ↗", x: "X ↗" },
  },
  closing: {
    title: "Que el mundo físico se pueda buscar.",
    text: "ScoutHalo es mi empresa y mi dedicación a tiempo completo: la base de una visión mucho más amplia sobre cómo descubrimos y entendemos los lugares reales.",
    explore: "Explorar ScoutHalo ↗",
    connect: "Contáctame",
    related: "Páginas relacionadas",
    about: "Sobre mí →",
    story: "La historia de ScoutHalo →",
    now: "Dónde estamos ahora →",
  },
};

export const engineering: Localized<EngineeringCopy> = { en, es };
