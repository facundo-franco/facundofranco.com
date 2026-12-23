// /engineering copy, English and Spanish.
//
// ScoutHalo figures come from an internal repository audit; the timeline and
// agent counts are founder-reported. KYRON ONE and Sella are described as
// their own sites and repositories describe them (Dec 2026). Do not add or
// round any number, in either language. Product and technology names stay as
// they are.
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
    preview: { tag: string; label: string; caption: string };
    landmark: {
      title: string;
      text: string;
      diagram: string;
      key: [string, string, string];
      note: string;
      // The first is the headline result.
      results: Figure[];
      caption: string;
    };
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
    // The essay on agentoperator.io: a pointer to it, not a summary.
    thesis: {
      label: string;
      title: [string, string]; // two sentences; a line break falls between them
      text: string;
      read: string;
      alt: string;
      // Shown only once lib/site.ts has the articles' URLs.
      posts: { label: string; x: string; linkedin: string };
    };
    martel: { label: string; text: string; visit: string };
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
  application: "TypeScript, Next.js, React, Tailwind CSS, Python, Supabase, PostgreSQL, Vercel, Stripe, Resend",
  intelligence: "OpenAI APIs, SerpAPI, Wikidata, Wikimedia Commons",
  geo: "Leaflet, MapLibre GL, CesiumJS, MapTiler, OpenStreetMap, Google Photorealistic 3D Tiles",
  sella: "JavaScript, Node.js, Express, OpenAI API, Anthropic Claude",
};

const en: EngineeringCopy = {
  meta: {
    title: "Engineering & Product | Facundo Franco",
    description:
      "How Facundo Franco builds AI-native products: ScoutHalo, his company, with its search, evidence and geospatial systems, plus KYRON ONE and Sella.",
  },
  hero: {
    eyebrow: "Engineering & Product",
    title: ["I build ", "AI‑native", " products, end to end."],
    intro:
      "I'm the founder and CEO of ScoutHalo, AI search for real-world places. I lead its product, design and engineering, directing AI coding agents from first idea to production.",
    indexLabel: "On this page",
    index: [
      ["#building-scouthalo", "ScoutHalo"],
      ["#kyron", "KYRON ONE"],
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
      { value: "~5 months", label: "Of focused development by one founder, April–September 2026" },
      { value: "580", label: "Unit test files" },
      { value: "105", label: "End-to-end test specifications" },
      { value: "275K+", label: "Lines of TypeScript: 116 pages, 70 API routes, ~40 database tables" },
    ],
    proofNote:
      "From an internal repository audit; the timeline is founder-reported. Code volume shows scale, not quality.",
    systems: {
      title: "Built to know why a place fits.",
      items: [
        {
          title: "Search intelligence",
          text: "Reads a request as intent and constraints, retrieves candidates from several providers and ranks them deterministically. AI judges what keywords can't: whether a place actually fits.",
        },
        {
          title: "Evidence verification",
          text: "Claims need evidence. Unsupported ones are removed, and every requirement gets a confidence level.",
        },
        {
          title: "Geospatial reasoning",
          text: "Interprets geography, verifies coordinates and maps results. 3D buildings and landmark viewpoints are feature-flagged; a photorealistic 3D environment is a development prototype.",
        },
        {
          title: "Knowledge graph",
          text: "Each place keeps one identity while scheduled data acquisition adds evidence. Coverage, quality and freshness are measured, not assumed.",
        },
      ],
    },
    preview: {
      tag: "Product preview",
      label:
        "ScoutHalo product preview: a search for a good café to work from in New York, then the results, one place's details, and the map.",
      caption: "A shortened recording of the app. Live results vary.",
    },
    landmark: {
      title: "Can you really see it from there?",
      text: "A view can be the reason to choose a place, and listings rarely confirm it. ScoutHalo combines geography, visual analysis and source verification to classify each one.",
      diagram: "LANDMARK",
      key: ["View confirmed", "Unverified", "Obstructed"],
      note: "Conceptual illustration",
      results: [
        { value: "37/37", label: "Confirmed views that were correct, across four cities: 100% precision in this benchmark" },
        { value: "88%", label: "Recall: 37 of 42 evaluated views found" },
        { value: "82%", label: "Precision on a held-out multilingual query test set" },
        { value: "0", label: "Misreads across 253 ordinary queries" },
      ],
      caption:
        "Internal engineering evaluations. Performance varies across locations, queries and data availability.",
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
        text: "Private documents, web pages and notes, with a map of how people, dates and questions connect.",
      },
      {
        title: "Evidence retrieval",
        text: "Official European Central Bank figures, Wikipedia on request, and exact passages from the Library.",
      },
      {
        title: "Probabilistic forecasting",
        text: "Each question is forecast three ways: evidence alone, with numerical signals, and with a randomized control.",
      },
      {
        title: "Historical evaluation",
        text: "Backtested on past exchange rates, using only what was known then. Numerical signals did no better than random.",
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
    lead: "In intensive development I coordinate up to five Claude Code agents in parallel, occasionally seven, with ChatGPT as a reasoning partner. What matters isn't the count: it's choosing what to build, splitting it well and judging what comes back.",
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
    thesis: {
      label: "The Agent Operator thesis",
      title: ["The model is a commodity.", "The operator is not."],
      text: "My essay on directing AI agents and staying accountable for the result, drawn from building ScoutHalo.",
      read: "Read the thesis ↗",
      alt: "Engraving-style illustration of a person in a long coat, seen from behind with arms outstretched. Five lines rise from one hand and arc through five geometric solids; four return to the other hand in teal, and the fifth stops at an open circle.",
      posts: { label: "Also published on", x: "X ↗", linkedin: "LinkedIn ↗" },
    },
    martel: {
      label: "Also",
      text: "An independent project exploring AI agent deployment inside business operations.",
      visit: "Martel ↗",
    },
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
      "Cómo Facundo Franco construye productos nativos de IA: ScoutHalo, su empresa, con sus sistemas de búsqueda, evidencia y geografía, además de KYRON ONE y Sella.",
  },
  hero: {
    eyebrow: "Ingeniería y producto",
    title: ["Construyo productos ", "nativos de IA", ", de principio a fin."],
    intro:
      "Soy el fundador y CEO de ScoutHalo, búsqueda con IA de lugares reales. Lidero su producto, su diseño y su ingeniería, dirigiendo agentes de programación con IA desde la primera idea hasta producción.",
    indexLabel: "En esta página",
    index: [
      ["#building-scouthalo", "ScoutHalo"],
      ["#kyron", "KYRON ONE"],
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
      { value: "~5 meses", label: "De desarrollo concentrado por un solo fundador, de abril a septiembre de 2026" },
      { value: "580", label: "Archivos de pruebas unitarias" },
      { value: "105", label: "Especificaciones de pruebas end-to-end" },
      { value: "275K+", label: "Líneas de TypeScript: 116 páginas, 70 rutas de API, ~40 tablas de base de datos" },
    ],
    proofNote:
      "Según una auditoría interna del repositorio; la cronología es un dato informado por el fundador. El volumen de código muestra escala, no calidad.",
    systems: {
      title: "Hecho para saber por qué encaja un lugar.",
      items: [
        {
          title: "Inteligencia de búsqueda",
          text: "Interpreta la intención y las restricciones de cada consulta, recupera candidatos de varios proveedores y los ordena de forma determinística. La IA evalúa lo que las palabras clave no pueden: si un lugar realmente encaja.",
        },
        {
          title: "Verificación de evidencia",
          text: "Las afirmaciones necesitan evidencia. Las que no la tienen se eliminan, y cada requisito recibe un nivel de confianza.",
        },
        {
          title: "Razonamiento geoespacial",
          text: "Interpreta la geografía, verifica coordenadas y ubica los resultados en el mapa. Los edificios en 3D y los miradores están tras feature flags; el entorno 3D fotorrealista es un prototipo en desarrollo.",
        },
        {
          title: "Grafo de conocimiento",
          text: "Cada lugar conserva una única identidad mientras la adquisición programada de datos suma evidencia. La cobertura, la calidad y la actualización se miden, no se suponen.",
        },
      ],
    },
    preview: {
      tag: "Vista del producto",
      label:
        "Vista del producto ScoutHalo: una búsqueda de un buen café para trabajar en Nueva York, los resultados, los detalles de un lugar y el mapa.",
      caption: "Una grabación abreviada de la app, en inglés. Los resultados en vivo varían.",
    },
    landmark: {
      title: "¿De verdad se ve desde ahí?",
      text: "Una vista puede ser el motivo para elegir un lugar, y los listados rara vez la confirman. ScoutHalo combina geografía, análisis visual y verificación de fuentes para clasificar cada una.",
      diagram: "MONUMENTO",
      key: ["Vista confirmada", "Sin verificar", "Obstruida"],
      note: "Ilustración conceptual",
      results: [
        { value: "37/37", label: "Vistas confirmadas correctamente, en cuatro ciudades: 100% de precisión en esta evaluación" },
        { value: "88%", label: "Exhaustividad: 37 de 42 vistas evaluadas" },
        { value: "82%", label: "Precisión en un conjunto de prueba reservado de consultas multilingües" },
        { value: "0", label: "Interpretaciones erróneas en 253 consultas comunes" },
      ],
      caption:
        "Evaluaciones internas de ingeniería. El rendimiento varía según la ubicación, la consulta y la disponibilidad de datos.",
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
        text: "Documentos, páginas web y notas privadas, con un mapa de cómo se conectan personas, fechas y preguntas.",
      },
      {
        title: "Recuperación de evidencia",
        text: "Cifras oficiales del Banco Central Europeo, Wikipedia a pedido y pasajes exactos de la biblioteca.",
      },
      {
        title: "Pronóstico probabilístico",
        text: "Cada pregunta se pronostica de tres formas: solo con evidencia, con señales numéricas y con un control aleatorio.",
      },
      {
        title: "Evaluación histórica",
        text: "Probado con tipos de cambio pasados, usando solo lo que se sabía entonces. Las señales numéricas no superaron al azar.",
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
    lead: "En el desarrollo intensivo coordino hasta cinco agentes de Claude Code en paralelo, y en ocasiones siete, con ChatGPT como compañero de razonamiento. Lo importante no es la cantidad: es elegir qué construir, dividirlo bien y evaluar lo que vuelve.",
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
    thesis: {
      label: "La tesis del Agent Operator",
      title: ["El modelo es un commodity.", "El operador no."],
      text: "Mi ensayo sobre dirigir agentes de IA y hacerse responsable del resultado, a partir de la experiencia de construir ScoutHalo.",
      read: "Leer la tesis (en inglés) ↗",
      alt: "Ilustración de estilo grabado: una persona con abrigo largo, de espaldas y con los brazos abiertos. De una mano salen cinco líneas que se arquean a través de cinco sólidos geométricos; cuatro vuelven a la otra mano en verde azulado y la quinta se detiene en un círculo abierto.",
      posts: { label: "También publicado en", x: "X ↗", linkedin: "LinkedIn ↗" },
    },
    martel: {
      label: "También",
      text: "Un proyecto independiente que explora el despliegue de agentes de IA en las operaciones de una empresa.",
      visit: "Martel ↗",
    },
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
