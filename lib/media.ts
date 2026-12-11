// Media and appearances: talks, webinars, TV, podcasts, interviews and press,
// newest first, listed on /media. Only confirmed facts: a link is set only
// when it is verified, and no audience figure is shown until its source is
// confirmed. To add one, add an entry here; the page, its structured data and
// /llms.txt follow.

export type AppearanceKind = "talk" | "webinar" | "tv" | "podcast" | "interview" | "press";

export type Appearance = {
  id: string;
  kind: AppearanceKind;
  /** The organizer, channel, show or publication. */
  outlet: string;
  /** Display title, in the site's sentence style (ends with a full stop). */
  title: string;
  /** Short label beside the outlet, e.g. "Webinar · First public talk". */
  format: string;
  summary: string;
  /** Display date and the same date as ISO, for structured data. */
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

// The link's label when an entry sets none.
export const DEFAULT_URL_LABEL: Record<AppearanceKind, string> = {
  talk: "Watch the recording",
  webinar: "Watch the recording",
  tv: "Watch the interview",
  podcast: "Listen to the episode",
  interview: "Read the interview",
  press: "Read the article",
};

export const APPEARANCES: Appearance[] = [
  {
    id: "datacamp-ai-agent-operator",
    kind: "webinar",
    outlet: "DataCamp",
    title: "Becoming an AI Agent Operator.",
    format: "Webinar · First public talk",
    summary:
      "My first time speaking in public: a DataCamp webinar about building and operating AI agents in real-world workflows, where I shared what I'd learned building ScoutHalo by directing AI coding agents.",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    location: "Online",
    // DataCamp's official on-demand page; the replay opens after a free sign-up.
    url: "https://www.datacamp.com/resources/webinars/how-to-become-an-ai-agent-operator",
    urlLabel: "Watch on DataCamp",
    // The live-session frame from Facundo's post on X, cropped to the session
    // itself. Its on-screen counter is a moment in time, so the caption says
    // when; the full post stays one click away.
    image: {
      src: "/images/datacamp-session-live.png",
      width: 552,
      height: 295,
      alt: "The live DataCamp webinar “How to Become an AI Agent Operator”, 27 minutes in: four speakers on video, including Facundo Franco, with the audience chat alongside.",
      caption: "The live session, 27 minutes in.",
      href: "https://x.com/facundofranco_/status/2098448293063807117",
      hrefLabel: "View the post on X",
    },
  },
];

// What Facundo speaks about, each grounded in what the site already tells.
export const TOPICS = [
  {
    title: "Building with AI coding agents",
    text: "How a self-taught builder, trained through Udemy and about 20 hands-on projects, took ScoutHalo from concept to a functioning product in about five months, coordinating up to five parallel AI coding agents, occasionally seven.",
    link: { href: "/engineering", label: "How ScoutHalo is built" },
  },
  {
    title: "AI search for the physical world",
    text: "Why maps and reviews can't tell you whether a place fits what you need, and how ScoutHalo uses AI to find real places and explain the fit.",
  },
  {
    title: "Founding from Uruguay",
    text: "An unconventional path from e-commerce operations to a Delaware company, built from one small room in Uruguay.",
  },
] as const;
