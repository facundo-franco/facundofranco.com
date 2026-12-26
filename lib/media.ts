// Media and appearances: talks, webinars, TV, podcasts, interviews and press,
// newest first, listed on /media. Only confirmed facts: a link is set only
// when it is verified, and no audience figure is shown until its source is
// confirmed. To add one, add an entry here, with its text in English and
// Spanish; the page, its structured data and /llms.txt follow.

import { formatDate, type Locale, type Localized } from "./i18n";
import { tvInterview } from "@/i18n/tv-interview";
import { TV, TV_ANCHOR } from "./tv-interview";

export type AppearanceKind = "talk" | "webinar" | "tv" | "podcast" | "interview" | "press";

// One appearance in one language: what the page, the schema and llms.txt use.
export type Appearance = {
  id: string;
  kind: AppearanceKind;
  /** The organizer, channel, show or publication. */
  outlet: string;
  /** The outlet's own site, for structured data. */
  outletUrl?: string;
  /** Display title, in the site's sentence style (ends with a full stop). */
  title: string;
  /** Short label beside the outlet, e.g. "Webinar · First public talk". */
  format: string;
  summary: string;
  /** Display date, and the same date as ISO, for structured data. */
  date: string;
  isoDate: string;
  /** Overrides the "Date" label, e.g. "Airs" before a broadcast. */
  dateLabel?: string;
  location?: string;
  audience?: { value: string; label: string };
  /** The appearance itself: recording, episode or article. Verified links only. */
  url?: string;
  /** Overrides the link's default label for its kind. */
  urlLabel?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    /** Shown under the image; say when a screenshot was taken. */
    caption?: string;
    // The post the screenshot comes from, when there is one.
    href?: string;
    hrefLabel?: string;
  };
};

// As written below: every visible text in each language. The date is given
// once, as ISO, and formatted per language.
type AppearanceSource = {
  id: string;
  kind: AppearanceKind;
  outlet: string;
  outletUrl?: string;
  title: Localized;
  format: Localized;
  summary: Localized;
  isoDate: string;
  dateLabel?: Localized;
  location?: Localized;
  audience?: { value: Localized; label: Localized };
  url?: string;
  urlLabel?: Localized;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: Localized;
    caption?: Localized;
    href?: string;
    hrefLabel?: Localized;
  };
};

// The link's label when an entry sets none.
export const DEFAULT_URL_LABEL: Record<AppearanceKind, Localized> = {
  talk: { en: "Watch the recording", es: "Ver la grabación" },
  webinar: { en: "Watch the recording", es: "Ver la grabación" },
  tv: { en: "Watch the interview", es: "Ver la entrevista" },
  podcast: { en: "Listen to the episode", es: "Escuchar el episodio" },
  interview: { en: "Read the interview", es: "Leer la entrevista" },
  press: { en: "Read the article", es: "Leer el artículo" },
};

const APPEARANCES: AppearanceSource[] = [
  // Shown on /media as its own card, with the excerpt and the links to the
  // full interview (components/TvInterviewCard.tsx). Only the year is
  // confirmed, so only the year is given.
  {
    id: TV_ANCHOR,
    kind: "tv",
    outlet: TV.broadcaster,
    title: { en: tvInterview.en.card.title, es: tvInterview.es.card.title },
    format: { en: tvInterview.en.card.format, es: tvInterview.es.card.format },
    summary: { en: tvInterview.en.card.summary, es: tvInterview.es.card.summary },
    isoDate: TV.year,
    location: TV.country,
  },
  {
    id: "datacamp-ai-agent-operator",
    kind: "webinar",
    outlet: "DataCamp",
    outletUrl: "https://www.datacamp.com",
    title: {
      en: "How to Become an AI Agent Operator.",
      es: "Cómo convertirse en operador de agentes de IA.",
    },
    format: { en: "Webinar · First public talk", es: "Webinar · Primera charla pública" },
    summary: {
      en: "My first time speaking in public: a DataCamp webinar about building and operating AI agents in real-world workflows, where I shared what I'd learned building ScoutHalo by directing AI coding agents.",
      es: "La primera vez que hablé en público: un webinar de DataCamp sobre cómo construir y operar agentes de IA en flujos de trabajo reales, donde compartí lo que había aprendido construyendo ScoutHalo al dirigir agentes de programación con IA.",
    },
    isoDate: "2026-09-11",
    location: { en: "Online", es: "Online" },
    // DataCamp's official on-demand page; the replay opens after a free sign-up.
    url: "https://www.datacamp.com/resources/webinars/how-to-become-an-ai-agent-operator",
    urlLabel: { en: "Watch on DataCamp", es: "Ver en DataCamp" },
    // The live-session frame from Facundo's post on X, cropped to the session
    // itself. Its on-screen counter is a moment in time, so the caption says
    // when; the full post stays one click away.
    image: {
      src: "/images/datacamp-session-live.png",
      width: 552,
      height: 295,
      alt: {
        en: "The live DataCamp webinar “How to Become an AI Agent Operator”, 27 minutes in: four speakers on video, including Facundo Franco, with the audience chat alongside.",
        es: "El webinar en vivo de DataCamp “How to Become an AI Agent Operator”, a los 27 minutos: cuatro oradores en video, entre ellos Facundo Franco, con el chat del público al costado.",
      },
      caption: { en: "The live session, 27 minutes in.", es: "La sesión en vivo, a los 27 minutos." },
      href: "https://x.com/facundofranco_/status/2098448293063807117",
      hrefLabel: { en: "View the post on X", es: "Ver la publicación en X" },
    },
  },
];

/** The appearances in one language, newest first. */
export function appearances(locale: Locale): Appearance[] {
  return APPEARANCES.map((a) => ({
    id: a.id,
    kind: a.kind,
    outlet: a.outlet,
    ...(a.outletUrl ? { outletUrl: a.outletUrl } : {}),
    title: a.title[locale],
    format: a.format[locale],
    summary: a.summary[locale],
    date: formatDate(locale, a.isoDate),
    isoDate: a.isoDate,
    ...(a.dateLabel ? { dateLabel: a.dateLabel[locale] } : {}),
    ...(a.location ? { location: a.location[locale] } : {}),
    ...(a.audience
      ? { audience: { value: a.audience.value[locale], label: a.audience.label[locale] } }
      : {}),
    ...(a.url ? { url: a.url } : {}),
    urlLabel: a.urlLabel?.[locale] ?? DEFAULT_URL_LABEL[a.kind][locale],
    ...(a.image
      ? {
          image: {
            src: a.image.src,
            width: a.image.width,
            height: a.image.height,
            alt: a.image.alt[locale],
            ...(a.image.caption ? { caption: a.image.caption[locale] } : {}),
            ...(a.image.href ? { href: a.image.href } : {}),
            ...(a.image.hrefLabel ? { hrefLabel: a.image.hrefLabel[locale] } : {}),
          },
        }
      : {}),
  }));
}
