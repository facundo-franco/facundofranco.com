// The founder timeline on the homepage, oldest first. Dates are only those on
// record: the original note, the ScoutHalo repository history (ScoutNYC v1
// built 30 Mar 2026; rebranded ScoutHalo 28 May 2026; development dates, not
// public launches), the build-room photo, the Delaware certificate of
// incorporation (9 Sep 2026). Anything undated uses neutral chronology
// ("Before", "Today", "Next"). The DataCamp webinar is told on /media, /about and
// /building-scouthalo, not here: this line is the company's.

import type { Locale, Localized } from "./i18n";

// Text fields are given in every language; journey(locale) flattens them.
type MilestoneSource = {
  id: string;
  when: Localized;
  title: Localized;
  text: Localized;
  /** The English path; localized where it's rendered. */
  href: string;
  /** A real image, or a text tile (a name over two short mono lines) when there is none. */
  image?: { src: string; alt: Localized; position?: string; contain?: boolean };
  place?: { name: Localized; lat: Localized; lon: Localized };
  /** The forward-looking end of the line. */
  next?: boolean;
};

export type Milestone = {
  id: string;
  when: string;
  title: string;
  text: string;
  href: string;
  image?: { src: string; alt: string; position?: string; contain?: boolean };
  place?: { name: string; lat: string; lon: string };
  next?: boolean;
};

const JOURNEY: MilestoneSource[] = [
  {
    id: "operating",
    when: { en: "Before ScoutHalo", es: "Antes de ScoutHalo" },
    title: { en: "Learning to operate", es: "Aprender a operar" },
    text: {
      en: "A year and a half running day-to-day operations for a Mercado Libre seller in Montevideo: 30–50 orders a day.",
      es: "Un año y medio a cargo de las operaciones diarias de un vendedor de Mercado Libre en Montevideo: 30–50 pedidos por día.",
    },
    href: "/about#operating",
    image: {
      src: "/images/montevideo-palacio-salvo.webp",
      alt: {
        en: "Palacio Salvo on Plaza Independencia, Montevideo, under a clear blue sky.",
        es: "El Palacio Salvo en la Plaza Independencia de Montevideo, bajo un cielo despejado.",
      },
      position: "50% 32%",
    },
  },
  {
    id: "note",
    when: { en: "9 Oct 2025", es: "9 oct 2025" },
    title: { en: "The note", es: "La nota" },
    // The note itself, quoted as written, in both languages.
    text: {
      en: "“App para encontrar lugares especificos para cada creador de contenido.”",
      es: "“App para encontrar lugares especificos para cada creador de contenido.”",
    },
    href: "/building-scouthalo#the-idea",
    image: {
      src: "/images/scouthalo-original-note-october-2025.webp",
      alt: {
        en: "The original iPhone note, dated 9 October 2025.",
        es: "La nota original del iPhone, del 9 de octubre de 2025.",
      },
      position: "50% 8%",
    },
  },
  {
    id: "scoutnyc",
    when: { en: "Mar 2026", es: "Mar 2026" },
    title: { en: "ScoutNYC", es: "ScoutNYC" },
    text: {
      en: "The first version: a hand-built library of New York shoot locations. I was the database.",
      es: "La primera versión: una biblioteca de locaciones de rodaje en Nueva York armada a mano. La base de datos era yo.",
    },
    href: "/building-scouthalo#the-first-version",
    image: {
      src: "/images/scoutnyc-01-landing.webp",
      alt: { en: "The ScoutNYC landing page on iPhone.", es: "La página de inicio de ScoutNYC en un iPhone." },
      position: "50% 22%",
    },
  },
  {
    id: "all-in",
    when: { en: "Apr–Sep 2026", es: "Abr–sep 2026" },
    title: { en: "ScoutHalo", es: "ScoutHalo" },
    text: {
      en: "Renamed in May, and rebuilt so AI finds and evaluates places. About five months of focused development; the first functioning version by Aug–Sep.",
      es: "Renombrado en mayo y reconstruido para que la IA encuentre y evalúe lugares. Unos cinco meses de desarrollo concentrado; la primera versión funcional, en agosto–septiembre.",
    },
    href: "/building-scouthalo#all-in",
    image: {
      src: "/images/scouthalo-build-room-uruguay-2026.jpg",
      alt: {
        en: "The small room in Uruguay where ScoutHalo was built.",
        es: "La pequeña habitación en Uruguay donde se construyó ScoutHalo.",
      },
      position: "50% 45%",
    },
  },
  {
    id: "incorporated",
    when: { en: "9 Sep 2026", es: "9 sep 2026" },
    title: { en: "ScoutHalo, Inc.", es: "ScoutHalo, Inc." },
    text: {
      en: "Incorporated in Delaware, United States.",
      es: "Constituida en Delaware, Estados Unidos.",
    },
    href: "/building-scouthalo#incorporated",
    image: {
      src: "/images/scouthalo-inc-delaware-certificate-2026.webp",
      alt: {
        en: "The Delaware certificate of incorporation of ScoutHalo, Inc.",
        es: "El certificado de constitución de ScoutHalo, Inc. en Delaware.",
      },
      position: "50% 12%",
    },
  },
  {
    id: "live",
    when: { en: "Today", es: "Hoy" },
    title: { en: "Live", es: "En funcionamiento" },
    text: {
      en: "Free and Pro plans, with working payments. Still early, with its first users.",
      es: "Planes Free y Pro, con pagos operativos. Todavía en una etapa temprana, con sus primeros usuarios.",
    },
    href: "/building-scouthalo#today",
    image: {
      src: "/images/scouthalo-home-mobile-october-2026.webp",
      alt: { en: "ScoutHalo's homepage on a phone.", es: "La página de inicio de ScoutHalo en un teléfono." },
      position: "50% 20%",
    },
  },
  {
    id: "next",
    when: { en: "Next", es: "Lo que viene" },
    title: { en: "The next stage", es: "La próxima etapa" },
    text: {
      en: "Funding, a founding team, and the first paying customers.",
      es: "Financiación, un equipo fundador y los primeros clientes de pago.",
    },
    href: "/now",
    place: {
      name: { en: "Next stop: San Francisco", es: "Próxima parada: San Francisco" },
      lat: { en: "Currently based", es: "Actualmente" },
      lon: { en: "in Uruguay", es: "en Uruguay" },
    },
    next: true,
  },
];

/** The timeline in one language. */
export function journey(locale: Locale): Milestone[] {
  return JOURNEY.map((m) => ({
    id: m.id,
    when: m.when[locale],
    title: m.title[locale],
    text: m.text[locale],
    href: m.href,
    ...(m.image ? { image: { ...m.image, alt: m.image.alt[locale] } } : {}),
    ...(m.place
      ? { place: { name: m.place.name[locale], lat: m.place.lat[locale], lon: m.place.lon[locale] } }
      : {}),
    ...(m.next ? { next: true } : {}),
  }));
}
