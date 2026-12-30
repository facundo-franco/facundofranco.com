// Reusable JSON-LD builders. One canonical Person, one ScoutHalo Organization,
// referenced by @id, never duplicated by hand. Person and Organization stay in
// English on both languages: scouthalo.com publishes the same nodes, word for
// word. Page nodes carry each language's URL, name and inLanguage.
import { AGENT_OPERATOR_IDS, AGENT_OPERATOR_SOCIALS, AGENT_OPERATOR_TAGLINE, AGENT_OPERATOR_THESIS_URL, AGENT_OPERATOR_URL, IDS, KYRON_URL, PAGE_UPDATED, ROLE, SAME_AS, SELLA_REPO, SELLA_URL, SCOUTHALO_WHAT, SCOUTHALO_ABOUT, SCOUTHALO_EMAIL, SCOUTHALO_SAME_AS, SCOUTHALO_TAGLINE, SCOUTHALO_URL, SITE, SITE_L } from "./site";
import { HTML_LANG, LOCALES, href, type Locale } from "./i18n";
import type { Appearance, AppearanceKind } from "./media";
import type { Article } from "./writing";
import { TV, TV_PATH, tvImageUrl, tvVideoUrl } from "./tv-interview";

type Node = Record<string, unknown>;

export const personRef = () => ({ "@id": IDS.person });

// The portrait, as an ImageObject so search engines get its size and subject.
const personImage = (): Node => ({
  "@type": "ImageObject",
  "@id": `${SITE.url}/#portrait`,
  url: SITE.url + SITE.personImage,
  contentUrl: SITE.url + SITE.personImage,
  width: SITE.personImageSize,
  height: SITE.personImageSize,
  caption: `Facundo Franco, ${ROLE}`,
});

export function personNode(): Node {
  return {
    "@type": "Person",
    "@id": IDS.person,
    name: "Facundo Franco",
    givenName: "Facundo",
    familyName: "Franco",
    url: `${SITE.url}/`,
    image: personImage(),
    jobTitle: "Founder & CEO",
    description: `${ROLE}, ${SCOUTHALO_WHAT}.`,
    // ScoutHalo's side of the relationship is Organization.founder (below).
    worksFor: { "@id": IDS.scouthalo },
    // Where he lives now. San Francisco is the next stop, not a residence, so
    // it stays out of structured data until the move happens.
    homeLocation: { "@type": "Country", name: "Uruguay" },
    // As /about states it. Helps tell this Facundo Franco from others.
    birthPlace: { "@type": "Place", name: "Montevideo, Uruguay" },
    knowsAbout: ["AI search", "Location discovery", "Product development", "AI-assisted software development", "Agent Operator", "E-commerce operations"],
    sameAs: SAME_AS,
    // scouthalo.com/about describes the same Person under the same @id.
    subjectOf: { "@type": "AboutPage", "@id": `${SCOUTHALO_ABOUT}#webpage`, url: SCOUTHALO_ABOUT },
  };
}

export function organizationNode(): Node {
  return {
    "@type": "Organization",
    "@id": IDS.scouthalo,
    name: "ScoutHalo",
    legalName: "ScoutHalo, Inc.",
    // Delaware certificate of incorporation, filed 9 Sep 2026.
    foundingDate: "2026-09-09",
    url: `${SCOUTHALO_URL}/`,
    slogan: SCOUTHALO_TAGLINE,
    // The logo scouthalo.com itself publishes, so both sites name one image.
    logo: {
      "@type": "ImageObject",
      url: `${SCOUTHALO_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    // The official positioning, then scouthalo.com's own Organization description.
    // Keep in step with that site.
    description:
      "The AI-powered discovery platform for real-world places. Find the right real-world place for what you need, and understand whether it actually fits before you go.",
    founder: personRef(),
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SCOUTHALO_EMAIL },
    sameAs: [...SCOUTHALO_SAME_AS],
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: "facundofranco.com",
    description: SITE.description,
    inLanguage: [...LOCALES],
    publisher: personRef(),
    about: personRef(),
  };
}

const graph = (nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });

// The homepage is the canonical profile: a ProfilePage about the Person, so
// name searches have one clear page to resolve to.
// The page's URL in a language, and the URL of every language version.
const pageUrl = (locale: Locale, path: string) => SITE.url + href(locale, path);
// The same, for functions whose own parameter is called pageUrl.
const pageUrlOf = pageUrl;
const lang = (locale: Locale) => HTML_LANG[locale];

export function homeGraph(locale: Locale) {
  const url = pageUrl(locale, "/");
  return graph([
    websiteNode(),
    {
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: SITE_L[locale].title,
      description: SITE_L[locale].description,
      inLanguage: lang(locale),
      isPartOf: { "@id": IDS.website },
      mainEntity: personRef(),
      primaryImageOfPage: { "@id": `${SITE.url}/#portrait` },
      dateModified: PAGE_UPDATED["/"],
    },
    personNode(),
    organizationNode(),
  ]);
}

// /about: a ProfilePage whose subject is the canonical Person.
export function aboutGraph(locale: Locale) {
  const url = pageUrl(locale, "/about");
  return graph([
    {
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: locale === "es" ? "Sobre Facundo Franco" : "About Facundo Franco",
      inLanguage: lang(locale),
      isPartOf: { "@id": IDS.website },
      mainEntity: personRef(),
      dateModified: PAGE_UPDATED["/about"],
    },
    personNode(),
    organizationNode(),
  ]);
}

// /building-scouthalo: the founder story, as an Article by the Person.
export function storyGraph({
  locale,
  headline,
  description,
  image,
  datePublished,
  dateModified,
}: {
  locale: Locale;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = pageUrl(locale, "/building-scouthalo");
  return graph([
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      image: SITE.url + image,
      datePublished,
      dateModified,
      inLanguage: lang(locale),
      author: personRef(),
      publisher: personRef(),
      about: { "@id": IDS.scouthalo },
      isPartOf: { "@id": IDS.website },
    },
    personNode(),
    organizationNode(),
  ]);
}

export function articleGraph(a: Article) {
  return graph([
    {
      "@type": "BlogPosting",
      "@id": `${SITE.url}/writing/${a.slug}#article`,
      headline: a.title,
      description: a.description,
      url: `${SITE.url}/writing/${a.slug}`,
      mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}/writing/${a.slug}` },
      ...(a.publishedAt ? { datePublished: a.publishedAt } : {}),
      ...(a.updatedAt || a.publishedAt ? { dateModified: a.updatedAt ?? a.publishedAt } : {}),
      image: a.ogImage ? SITE.url + a.ogImage : SITE.url + SITE.personImage,
      author: personRef(),
      publisher: personRef(),
      isPartOf: { "@id": IDS.website },
    },
  ]);
}

// /media: a CollectionPage of appearances. Talks and webinars are Events with
// the Person as performer; broadcasts, episodes, interviews and articles are
// creative works about the Person, published by their outlet. Only the facts
// shown on the page; a link is included only when verified.
const WORK_TYPE: Record<Exclude<AppearanceKind, "talk" | "webinar">, string> = {
  tv: "TVEpisode",
  podcast: "PodcastEpisode",
  interview: "Article",
  press: "NewsArticle",
};

function appearanceNode(a: Appearance, pageUrl: string, locale: Locale): Node {
  const id = `${pageUrl}#${a.id}`;
  const name = a.title.replace(/\.$/, "");
  const image = a.image ? { image: SITE.url + a.image.src } : {};

  if (a.kind === "talk" || a.kind === "webinar") {
    return {
      "@type": "Event",
      "@id": id,
      name,
      description: a.summary,
      startDate: a.isoDate,
      url: a.url ?? id,
      organizer: { "@type": "Organization", name: a.outlet, ...(a.outletUrl ? { url: a.outletUrl } : {}) },
      performer: personRef(),
      ...(a.location === "Online"
        ? {
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
            location: { "@type": "VirtualLocation", name: "Online", url: a.url ?? id },
          }
        : a.location
          ? { location: { "@type": "Place", name: a.location } }
          : {}),
      ...image,
      ...(a.url ? { recordedIn: { "@type": "VideoObject", name, url: a.url } } : {}),
    };
  }

  if (a.kind === "tv") {
    const watch = pageUrlOf(locale, TV_PATH);
    return {
      "@type": "TVEpisode",
      "@id": id,
      name,
      description: a.summary,
      datePublished: a.isoDate,
      url: watch,
      inLanguage: "es",
      partOfSeries: { "@type": "TVSeries", name: TV.program },
      publisher: { "@type": "Organization", name: `${TV.broadcaster} (${TV.country.en})` },
      about: personRef(),
      actor: personRef(),
      mentions: { "@id": IDS.scouthalo },
      image: tvImageUrl(),
      // The excerpt hosted here, described in full on its watch page.
      video: { "@id": `${watch}#video` },
      // The full interview, as published on YouTube in three parts.
      hasPart: TV.parts.map((p) => ({ "@type": "CreativeWork", name: `${TV.program}, part ${p.n}`, url: p.url })),
    };
  }

  return {
    "@type": WORK_TYPE[a.kind],
    "@id": id,
    name,
    description: a.summary,
    datePublished: a.isoDate,
    ...(a.url ? { url: a.url } : {}),
    publisher: { "@type": "Organization", name: a.outlet },
    about: personRef(),
    ...image,
  };
}

export function mediaGraph(items: Appearance[], locale: Locale) {
  const url = pageUrl(locale, "/media");
  return graph([
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name:
        locale === "es"
          ? "Facundo Franco: charlas, entrevistas y prensa"
          : "Facundo Franco: Talks, Interviews & Press",
      inLanguage: lang(locale),
      isPartOf: { "@id": IDS.website },
      about: personRef(),
      hasPart: items.map((a) => ({ "@id": `${url}#${a.id}` })),
      dateModified: PAGE_UPDATED["/media"],
    },
    ...items.map((a) => appearanceNode(a, url, locale)),
    personNode(),
  ]);
}

// Sella, the first AI product: a prototype built Mar–Jun 2026 (from its
// repositories' commit history). Development dates only; no launch is claimed.
function sellaNode(): Node {
  return {
    "@type": "SoftwareApplication",
    "@id": IDS.sella,
    name: "Sella",
    url: SELLA_URL,
    description: "An AI sales assistant prototype for e-commerce, built between March and June 2026.",
    applicationCategory: "BusinessApplication",
    dateCreated: "2026-03",
    creator: personRef(),
    sameAs: [SELLA_REPO],
  };
}

// KYRON ONE, an independent product in private access. No launch date, price or
// accuracy is claimed; its site calls forecasting experimental.
function kyronNode(): Node {
  return {
    "@type": "SoftwareApplication",
    "@id": IDS.kyron,
    name: "KYRON ONE",
    url: KYRON_URL,
    description: "An emerging private predictive intelligence platform with experimental forecasting. Invitation-only.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: personRef(),
  };
}

// Agent Operator, the initiative, as agentoperator.io describes itself under
// the same @id: name, slogan, description and logo word for word.
function agentOperatorNode(): Node {
  return {
    "@type": "Organization",
    "@id": AGENT_OPERATOR_IDS.organization,
    name: "Agent Operator",
    url: AGENT_OPERATOR_URL,
    slogan: AGENT_OPERATOR_TAGLINE,
    description:
      "An independent research and educational initiative exploring the emerging discipline of building software through AI agents.",
    logo: {
      "@type": "ImageObject",
      url: `${AGENT_OPERATOR_URL}images/agent-operator-logo.png`,
      width: 1080,
      height: 1080,
    },
    founder: personRef(),
    knowsAbout: ["AI-native engineering", "AI agent orchestration", "Human accountability"],
    sameAs: AGENT_OPERATOR_SOCIALS.map((s) => s.href),
  };
}

// Its thesis, by the same Person. That site publishes the full Article and
// DefinedTerm under these @ids; this node only states the authorship link so
// both graphs resolve to one author.
function agentOperatorThesisNode(): Node {
  return {
    "@type": "Article",
    "@id": AGENT_OPERATOR_IDS.article,
    headline: "The model is a commodity. The operator is not.",
    alternativeHeadline: "Agent Operator: The Emerging Discipline of AI-Native Engineering",
    url: AGENT_OPERATOR_THESIS_URL,
    inLanguage: "en",
    datePublished: "2026-12-12",
    author: personRef(),
    publisher: { "@id": AGENT_OPERATOR_IDS.organization },
    isPartOf: { "@type": "WebSite", "@id": AGENT_OPERATOR_IDS.website, url: AGENT_OPERATOR_URL, name: "Agent Operator" },
    about: { "@type": "DefinedTerm", "@id": AGENT_OPERATOR_IDS.term, name: "Agent Operator" },
    mentions: { "@id": IDS.scouthalo },
  };
}

// /engineering: a WebPage about the Person and ScoutHalo, mentioning the other
// products he has built and Agent Operator, his research initiative.
export function engineeringGraph({
  name,
  description,
  locale,
}: {
  name: string;
  description: string;
  locale: Locale;
}) {
  const url = pageUrl(locale, "/engineering");
  return graph([
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: lang(locale),
      isPartOf: { "@id": IDS.website },
      about: [personRef(), { "@id": IDS.scouthalo }],
      mentions: [{ "@id": IDS.kyron }, { "@id": IDS.sella }, { "@id": AGENT_OPERATOR_IDS.organization }, { "@id": AGENT_OPERATOR_IDS.article }],
      author: personRef(),
      dateModified: PAGE_UPDATED["/engineering"],
    },
    kyronNode(),
    sellaNode(),
    agentOperatorNode(),
    agentOperatorThesisNode(),
    personNode(),
    organizationNode(),
  ]);
}

// /media/tv-interview-2026: a watch page whose main content is the excerpt
// from the Hasta el Hueso interview. One VideoObject per language page (the
// same file, described in that page's language; the audio is Spanish), linked
// to the canonical Person and to ScoutHalo by @id. Facts from
// lib/tv-interview.ts: measured duration and size, first publication here.
export function tvInterviewGraph({
  locale,
  title,
  description,
  videoName,
  videoDescription,
  imageCaption,
  breadcrumb,
}: {
  locale: Locale;
  title: string;
  description: string;
  videoName: string;
  videoDescription: string;
  imageCaption: string;
  breadcrumb: { media: string; here: string };
}) {
  const url = pageUrl(locale, TV_PATH);
  const imageId = tvImageUrl();
  return graph([
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: lang(locale),
      isPartOf: { "@id": IDS.website },
      about: personRef(),
      mainEntity: { "@id": `${url}#video` },
      primaryImageOfPage: { "@id": imageId },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      datePublished: TV.uploadDate,
      dateModified: PAGE_UPDATED[TV_PATH],
    },
    {
      "@type": "VideoObject",
      "@id": `${url}#video`,
      name: videoName,
      description: videoDescription,
      thumbnailUrl: [tvImageUrl()],
      uploadDate: TV.uploadDate,
      duration: TV.video.isoDuration,
      contentUrl: tvVideoUrl(),
      encodingFormat: TV.video.type,
      width: TV.video.width,
      height: TV.video.height,
      contentSize: `${TV.video.bytes}`,
      inLanguage: "es",
      isFamilyFriendly: true,
      url,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      image: { "@id": imageId },
      about: [
        personRef(),
        { "@id": IDS.scouthalo },
        { "@type": "Thing", name: "Artificial intelligence" },
        { "@type": "Thing", name: "Entrepreneurship" },
      ],
      actor: personRef(),
      publisher: personRef(),
      creditText: `${TV.program}, ${TV.broadcaster} (${TV.country.en})`,
      // The full interview it is cut from, as published on YouTube.
      isBasedOn: TV.parts.map((p) => p.url),
    },
    {
      "@type": "ImageObject",
      "@id": imageId,
      url: imageId,
      contentUrl: imageId,
      width: TV.image.width,
      height: TV.image.height,
      caption: imageCaption,
      creditText: `${TV.program}, ${TV.broadcaster} (${TV.country.en})`,
      about: personRef(),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: breadcrumb.media, item: pageUrl(locale, "/media") },
        { "@type": "ListItem", position: 2, name: breadcrumb.here, item: url },
      ],
    },
    personNode(),
    organizationNode(),
  ]);
}
