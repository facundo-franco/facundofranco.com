// Homepage copy: hero, 01 What I'm building, 02 The journey, 03 Now,
// 04 Get in touch. The journey's stops live in lib/journey.ts.
import type { Localized } from "@/lib/i18n";

const en = {
  hero: {
    // Rendered with <strong>ScoutHalo</strong> between before and after.
    before:
      "I'm a founder from Uruguay, with a background in software development, e‑commerce and visual design. Today I'm building ",
    after:
      " full-time: the AI-powered discovery platform for real-world places. It finds the ones that fit what you need, and tells you why.",
    primary: "See what I'm building ↓",
    secondary: "Get in touch",
  },
  showcase: {
    eyebrow: "01 · What I'm building",
    lead: "Describe what you need, or start from a photo, and ScoutHalo finds real places, explains why each one fits, and helps you decide.",
    previewTag: "Product preview",
    videoLabel:
      "ScoutHalo product preview: searching “Beautiful quiet gardens and hidden courtyards in central London”, then browsing matching places on a map, opening Medici Courtyard to see why it fits, and getting a route there.",
    caption: "London · gardens & courtyards",
    // Every capability mirrors scouthalo.com (Nov 2026).
    capabilities: [
      { title: "Describe it", text: "Search in plain words: the kind of place, where, when, and what matters." },
      { title: "Or show it", text: "Start from a photo or a screenshot, and find real places that share its look." },
      { title: "Understand the fit", text: "Every result explains why it fits, and what to confirm before you go." },
      { title: "Decide", text: "Save places, organize them into collections, and compare a shortlist side by side." },
    ],
    today: "Today",
    todayText: "Live, with Free and Pro plans and working payments. Still early, with its first users.",
    ambition: "The ambition",
    ambitionText:
      "To build the intelligence layer for the physical world: discovery, understanding, inspiration and planning in one platform, grounded in real-world evidence.",
    engLabel: "Engineering & Product",
    engTitle: "From concept to a functioning platform.",
    engText: "Built independently through an AI-native development approach.",
    // As stated on /engineering.
    engFigure: { value: "~5 months", label: "Focused development, April–September 2026" },
    engCta: "Explore Engineering & Product →",
    visit: "Visit scouthalo.com ↗",
    howItStarted: "How it started →",
  },
  journey: {
    eyebrow: "02 · The journey",
    title: "From a note to a company.",
    intro: "How ScoutHalo came together, in the order it happened. Each step links to the full story.",
    story: "Read my story →",
    built: "How ScoutHalo was built →",
  },
  now: {
    eyebrow: "03 · Now",
    title: "Now.",
    lead: "The product exists. These four things decide what happens to it next.",
    // Plans, not results.
    priorities: [
      { index: "01", label: "Product", value: "Improving ScoutHalo from how people actually use it." },
      { index: "02", label: "Customers", value: "Finding the first paying customers, and validating that the demand is real." },
      { index: "03", label: "Funding", value: "Preparing to raise the first round, to give ScoutHalo real runway." },
      { index: "04", label: "Founding team", value: "Finding exceptional early people who want real ownership." },
    ],
    cta: "Read the full update →",
  },
  contact: {
    eyebrow: "04 · Get in touch",
    title: "Get in touch.",
    intro: "Email reaches me directly. Tell me who you are and why you're writing.",
    // General on purpose: no round size, terms, or traction beyond what the
    // site states elsewhere. Email subjects stay in English for triage.
    audiences: [
      {
        id: "investors",
        label: "Investors",
        title: "ScoutHalo's first round.",
        text: "I'm preparing to raise ScoutHalo's first round, to give it the runway to find its customers and build the team. If you invest at this stage, I'd be glad to talk.",
        cta: "Email me about investing",
      },
      {
        id: "founding-team",
        label: "Founding team",
        title: "Help build it.",
        text: "I'm looking for a few exceptional early people who want to own a big part of the product and the company.",
        cta: "What I'm looking for",
      },
      {
        id: "founders",
        label: "Founders",
        title: "Compare notes.",
        text: "If you're building something of your own, especially with AI, or you've been where I am now, I'd like to hear from you.",
        cta: "Say hello",
      },
    ],
    email: "Email",
    linkedin: "Or find me on LinkedIn ↗",
    press: "Press kit →",
  },
};

export type HomeCopy = typeof en;

const es: HomeCopy = {
  hero: {
    before:
      "Soy un fundador uruguayo, con experiencia en desarrollo de software, e‑commerce y diseño visual. Hoy me dedico a tiempo completo a construir ",
    after:
      ": la plataforma impulsada por IA para descubrir lugares reales. Encuentra los que encajan con lo que necesitas y te explica por qué.",
    primary: "Mira lo que estoy construyendo ↓",
    secondary: "Contáctame",
  },
  showcase: {
    eyebrow: "01 · Lo que estoy construyendo",
    lead: "Describe lo que necesitas, o parte de una foto, y ScoutHalo encuentra lugares reales, explica por qué encaja cada uno y te ayuda a decidir.",
    previewTag: "Vista previa del producto",
    videoLabel:
      "Vista previa de ScoutHalo: una búsqueda de “Beautiful quiet gardens and hidden courtyards in central London” (jardines tranquilos y patios escondidos en el centro de Londres), la exploración de los lugares en un mapa, la ficha de Medici Courtyard con el motivo por el que encaja y la ruta para llegar.",
    caption: "Londres · jardines y patios",
    capabilities: [
      { title: "Descríbelo", text: "Busca con tus propias palabras: qué tipo de lugar, dónde, cuándo y qué es importante." },
      { title: "O muéstralo", text: "Parte de una foto o una captura de pantalla y encuentra lugares reales con el mismo estilo." },
      { title: "Entiende por qué encaja", text: "Cada resultado explica por qué encaja y qué conviene confirmar antes de ir." },
      { title: "Decide", text: "Guarda lugares, organízalos en colecciones y compara tus opciones lado a lado." },
    ],
    today: "Hoy",
    todayText: "En funcionamiento, con planes Free y Pro y pagos operativos. Todavía en una etapa temprana, con sus primeros usuarios.",
    ambition: "La ambición",
    ambitionText:
      "Construir la capa de inteligencia del mundo físico: descubrimiento, comprensión, inspiración y planificación en una sola plataforma, con base en evidencia del mundo real.",
    engLabel: "Ingeniería y producto",
    engTitle: "Del concepto a una plataforma funcional.",
    engText: "Construida de forma independiente con un enfoque de desarrollo nativo de IA.",
    engFigure: { value: "~5 meses", label: "De desarrollo concentrado, abril–septiembre de 2026" },
    engCta: "Ver Ingeniería y producto →",
    visit: "Visitar scouthalo.com ↗",
    howItStarted: "Cómo empezó →",
  },
  journey: {
    eyebrow: "02 · El recorrido",
    title: "De una nota a una empresa.",
    intro: "Cómo se formó ScoutHalo, en el orden en que sucedió. Cada etapa lleva a la historia completa.",
    story: "Leer mi historia →",
    built: "Cómo se construyó ScoutHalo →",
  },
  now: {
    eyebrow: "03 · Ahora",
    title: "Ahora.",
    lead: "El producto existe. Estas cuatro cosas definen lo que viene.",
    priorities: [
      { index: "01", label: "Producto", value: "Mejorando ScoutHalo a partir de cómo lo usa la gente." },
      { index: "02", label: "Clientes", value: "Consiguiendo los primeros clientes de pago y validando que la demanda es real." },
      { index: "03", label: "Financiación", value: "Preparando la primera ronda de inversión, para darle a ScoutHalo margen real." },
      { index: "04", label: "Equipo fundador", value: "Buscando personas excepcionales que quieran asumir responsabilidad real desde el principio." },
    ],
    cta: "Leer la actualización completa →",
  },
  contact: {
    eyebrow: "04 · Contacto",
    title: "Hablemos.",
    intro: "Los emails me llegan directamente. Cuéntame quién eres y por qué me escribes.",
    audiences: [
      {
        id: "investors",
        label: "Inversores",
        title: "La primera ronda de ScoutHalo.",
        text: "Estoy preparando la primera ronda de inversión de ScoutHalo, para darle el margen necesario para encontrar a sus clientes y formar el equipo. Si inviertes en esta etapa, me encantaría conversar.",
        cta: "Escríbeme sobre inversión",
      },
      {
        id: "founding-team",
        label: "Equipo fundador",
        title: "Ayuda a construirlo.",
        text: "Busco a unas pocas personas excepcionales que quieran hacerse cargo de una parte importante del producto y de la empresa desde el principio.",
        cta: "Lo que estoy buscando",
      },
      {
        id: "founders",
        label: "Fundadores",
        title: "Compartamos experiencias.",
        text: "Si estás construyendo algo propio, sobre todo con IA, o ya pasaste por donde estoy yo ahora, me gustaría saber de ti.",
        cta: "Escríbeme",
      },
    ],
    email: "Email",
    linkedin: "O encuéntrame en LinkedIn ↗",
    press: "Kit de prensa →",
  },
};

export const home: Localized<HomeCopy> = { en, es };
