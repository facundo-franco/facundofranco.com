// Central site constants. Everything that could change lives here.
// English values feed structured data (shared with scouthalo.com, so they stay
// in English); the *_L versions are the same facts in every language.
import type { Localized } from "./i18n";

export const SITE = {
  url: "https://facundofranco.com",
  name: "Facundo Franco",
  title: "Facundo Franco | Founder & CEO of ScoutHalo",
  description:
    "Facundo Franco is a founder from Uruguay and the CEO of ScoutHalo, the AI-powered discovery platform for real-world places. The story so far, what's built, and what comes next.",
  ogImage: "/images/facundo-franco-founder-scouthalo.png",
  // 800px copy of the portrait for structured data and small avatars (the
  // original PNG is ~2 MB and is only ever served through next/image).
  personImage: "/images/facundo-franco-800.jpg",
  personImageSize: 800,
} as const;

// Founder role, used verbatim wherever the site names it.
export const ROLE = "Founder & CEO of ScoutHalo";
export const ROLE_L: Localized = { en: ROLE, es: "Fundador y CEO de ScoutHalo" };

// ScoutHalo's product line, as scouthalo.com states it (Nov 2026).
export const SCOUTHALO_TAGLINE = "Find the right place. Know why it fits.";
export const SCOUTHALO_TAGLINE_L: Localized = {
  en: SCOUTHALO_TAGLINE,
  es: "Encuentra el lugar indicado. Entiende por qué encaja.",
};

// ScoutHalo's official positioning (Dec 2026), used wherever the site names
// what it is. Search is a capability; discovery is the category.
export const SCOUTHALO_WHAT = "the AI-powered discovery platform for real-world places";
export const SCOUTHALO_WHAT_L: Localized = {
  en: SCOUTHALO_WHAT,
  es: "la plataforma impulsada por IA para descubrir lugares reales",
};

// The press bio, in the third person, on /about#press and in /llms.txt. Only
// facts the site already tells; update it when they change.
export const BIO_LINE = `Facundo Franco is the founder and CEO of ScoutHalo, ${SCOUTHALO_WHAT}.`;
export const BIO = `${BIO_LINE} Born in Montevideo in 2001 and raised in Punta del Este, Uruguay, he taught himself software development through Udemy courses and about 20 hands-on projects from 2022 to 2024, and spent a year and a half running day-to-day operations for a Mercado Libre seller in Montevideo. From March to June 2026 he built Sella, his first AI product, a sales assistant for e-commerce, while starting ScoutHalo, which he developed over about five months of focused work, from April to September 2026, by directing AI coding agents. ScoutHalo, Inc. was incorporated in Delaware in September 2026. That month he gave his first public talk, a DataCamp webinar on becoming an AI agent operator. He is currently based in Uruguay. Next stop: San Francisco.`;

// The press bio in Spanish, on /es/about#press. Same facts as BIO.
export const BIO_L: Localized<{ line: string; bio: string }> = {
  en: { line: BIO_LINE, bio: BIO },
  es: {
    line: `Facundo Franco es el fundador y CEO de ScoutHalo, ${SCOUTHALO_WHAT_L.es}.`,
    bio: `Facundo Franco es el fundador y CEO de ScoutHalo, ${SCOUTHALO_WHAT_L.es}. Nacido en Montevideo en 2001 y criado en Punta del Este, Uruguay, aprendió desarrollo de software por su cuenta con cursos de Udemy y unos 20 proyectos prácticos entre 2022 y 2024, y pasó un año y medio a cargo de las operaciones diarias de un vendedor de Mercado Libre en Montevideo. Entre marzo y junio de 2026 creó Sella, su primer producto de IA, un asistente de ventas para e-commerce, mientras empezaba ScoutHalo, que desarrolló durante unos cinco meses de trabajo concentrado, de abril a septiembre de 2026, dirigiendo agentes de programación con IA. ScoutHalo, Inc. se constituyó en Delaware en septiembre de 2026. Ese mismo mes dio su primera charla pública, un webinar de DataCamp sobre cómo convertirse en operador de agentes de IA. Actualmente vive en Uruguay. Próxima parada: San Francisco.`,
  },
};

// The site's own title and description, per language.
export const SITE_L: Localized<{ title: string; description: string }> = {
  en: { title: SITE.title, description: SITE.description },
  es: {
    title: "Facundo Franco | Fundador y CEO de ScoutHalo",
    description:
      "Facundo Franco es un fundador uruguayo y el CEO de ScoutHalo, la plataforma impulsada por IA para descubrir lugares reales. La historia hasta ahora, lo que está construido y lo que viene.",
  },
};

// The Person @id matches the founder reference published by scouthalo.com.
// The Organization @id is the one scouthalo.com itself publishes; it is an
// identifier, so it keeps that site's form even though links use www.
export const IDS = {
  person: `${SITE.url}/#facundo-franco`,
  website: `${SITE.url}/#website`,
  scouthalo: "https://scouthalo.com/#organization",
  sella: `${SITE.url}/engineering#sella`,
  kyron: `${SITE.url}/engineering#kyron`,
} as const;

export const SCOUTHALO_URL = "https://www.scouthalo.com";
// Sella, the first AI product (Mar–Jun 2026): a functioning demonstration.
export const SELLA_URL = "https://sellahq.com";
export const SELLA_REPO = "https://github.com/facundo-franco/Sella-AI";
export const SCOUTHALO_LINKEDIN = "https://www.linkedin.com/company/scouthalo/";
// ScoutHalo's /about, where scouthalo.com describes this same Person (same @id).
export const SCOUTHALO_ABOUT = `${SCOUTHALO_URL}/about`;
// ScoutHalo's public profiles, exactly as scouthalo.com's footer and Organization
// sameAs list them. Keep in step with that site (src/components/marketing/seo.ts).
export const SCOUTHALO_SAME_AS = [
  SCOUTHALO_LINKEDIN,
  "https://x.com/scouthalo_ai",
  "https://www.instagram.com/scouthalo.ai/",
  "https://www.tiktok.com/@scouthalo.ai",
  "https://www.facebook.com/scouthalo/",
  "https://www.youtube.com/@ScoutHalo",
] as const;
export const SCOUTHALO_EMAIL = "hello@scouthalo.com";

// agentoperator.io: Agent Operator, Facundo's independent research and
// education initiative. The www host is its canonical URL. The @ids below are
// the ones that site publishes, and it names this site's Person as founder.
export const AGENT_OPERATOR_URL = "https://www.agentoperator.io/";
export const AGENT_OPERATOR_THESIS_URL = `${AGENT_OPERATOR_URL}thesis`;
// The official tagline, word for word. The Spanish is this site's translation.
export const AGENT_OPERATOR_TAGLINE = "The discipline of building with AI.";
// Its profiles, in the order they always appear: LinkedIn before X.
export const AGENT_OPERATOR_SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/agentoperator/" },
  { label: "X", href: "https://x.com/agentoperatorio" },
  { label: "Instagram", href: "https://www.instagram.com/agentoperatorio/" },
] as const;
// The same thesis as native articles on LinkedIn and X. Paste each URL once it
// is published; until then its link on /engineering is not rendered.
export const AGENT_OPERATOR_POSTS: { linkedin: string | null; x: string | null } = {
  linkedin: null,
  x: null,
};
export const AGENT_OPERATOR_IDS = {
  website: `${AGENT_OPERATOR_URL}#website`,
  organization: `${AGENT_OPERATOR_URL}#organization`,
  article: `${AGENT_OPERATOR_THESIS_URL}#article`,
  term: `${AGENT_OPERATOR_THESIS_URL}#agent-operator`,
} as const;

// Independent projects, separate from ScoutHalo, shown on /engineering.
export const MARTEL_URL = "https://www.withmartel.com/";
export const KYRON_URL = "https://www.kyron.one/";

// Primary destinations, shared by the header and footer. "ScoutHalo" is the
// founder story on this site; the product site is linked separately and
// always marked external (↗). Contact jumps to the homepage's Get in touch.
// /media (talks, interviews, press) is linked from the footer, /about and the
// story, not the header.
// Paths are the English ones; components localize them with href() from
// lib/i18n.
export const NAV: { label: Localized; href: string; kind: "page" | "connect" }[] = [
  { label: { en: "About", es: "Sobre mí" }, href: "/about", kind: "page" },
  { label: { en: "Building ScoutHalo", es: "Creando ScoutHalo" }, href: "/building-scouthalo", kind: "page" },
  { label: { en: "Engineering & Product", es: "Ingeniería y producto" }, href: "/engineering", kind: "page" },
  { label: { en: "Now", es: "Ahora" }, href: "/now", kind: "page" },
  { label: { en: "Contact", es: "Contacto" }, href: "/#contact", kind: "connect" },
];

// Prefilled subjects so each audience's email is easy to triage.
export const mailto = (subject?: string) =>
  `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const EMAIL = "facundofn1906@gmail.com";

// Public profiles linked from the site (footer Connect). Also the Person's
// sameAs in structured data — only profiles the site itself shows.
export const SOCIALS = [
  { label: "X", href: "https://x.com/facundofranco_" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/facundo-franco" },
  { label: "Instagram", href: "https://www.instagram.com/facundofranco_1" },
  { label: "YouTube", href: "https://www.youtube.com/@facundofrancon" },
] as const;

// Profiles linked from the footer's Connect icons only (not in sameAs, which
// scouthalo.com mirrors).
export const GITHUB_URL = "https://github.com/facundo-franco";
export const TIKTOK_URL = "https://www.tiktok.com/@facundofranco_1";
export const FACEBOOK_URL = "https://www.facebook.com/@facundofrancon";

export const SAME_AS: string[] = SOCIALS.map((s) => s.href);

// X handle, credited on shared links (twitter:creator).
export const X_HANDLE = "@facundofranco_";


// The /now page's "last updated" stamp (year-month), also shown in the
// homepage's Now section, formatted per language. Update it whenever a
// priority moves.
export const NOW_UPDATED = "2026-12";

// Last meaningful content change per page (ISO dates). Feeds sitemap.xml and
// structured data; update a page's date whenever its content changes.
export const PAGE_UPDATED = {
  "/": "2026-12-30",
  "/about": "2026-12-30",
  "/building-scouthalo": "2026-12-30",
  "/engineering": "2026-12-30",
  "/now": "2026-12-26",
  "/media": "2026-12-30",
  "/media/tv-interview-2026": "2026-12-30",
  "/privacy": "2026-12-26",
} as const;
