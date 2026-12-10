// Reusable JSON-LD builders. One canonical Person, one ScoutHalo Organization,
// referenced by @id, never duplicated by hand.
import { IDS, PAGE_UPDATED, ROLE, SAME_AS, SCOUTHALO_WHAT, SCOUTHALO_LINKEDIN, SCOUTHALO_TAGLINE, SCOUTHALO_URL, SITE } from "./site";
import type { Talk } from "./talks";
import type { Article } from "./writing";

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
    knowsAbout: ["AI search", "Location discovery", "Product development", "AI-assisted software development", "E-commerce operations"],
    sameAs: SAME_AS,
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
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/images/scouthalo-mark.webp`,
      width: 1254,
      height: 1254,
    },
    // scouthalo.com's own Organization description, kept word for word.
    description:
      "Find the right real-world place for what you need, and understand whether it actually fits before you go.",
    founder: personRef(),
    sameAs: [SCOUTHALO_LINKEDIN],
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
    inLanguage: "en",
    publisher: personRef(),
    about: personRef(),
  };
}

const graph = (nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });

// The homepage is the canonical profile: a ProfilePage about the Person, so
// name searches have one clear page to resolve to.
export function homeGraph() {
  const url = `${SITE.url}/`;
  return graph([
    websiteNode(),
    {
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: SITE.title,
      description: SITE.description,
      inLanguage: "en",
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
export function aboutGraph() {
  const url = `${SITE.url}/about`;
  return graph([
    {
      "@type": "ProfilePage",
      "@id": `${url}#webpage`,
      url,
      name: "About Facundo Franco",
      inLanguage: "en",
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
  headline,
  description,
  image,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = `${SITE.url}/building-scouthalo`;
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
      inLanguage: "en",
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

// /talks: each appearance as an Event with the Person as performer. Only the
// facts shown on the page; a recording becomes a VideoObject when verified.
export function talksGraph(talks: Talk[]) {
  const url = `${SITE.url}/talks`;
  return graph([
    ...talks.map((t) => ({
      "@type": "Event",
      "@id": `${url}#${t.id}`,
      name: t.title.replace(/\.$/, ""),
      description: t.summary,
      startDate: t.isoDate,
      url: `${url}#${t.id}`,
      organizer: { "@type": "Organization", name: t.host },
      performer: personRef(),
      ...(t.location === "Online"
        ? {
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
            location: { "@type": "VirtualLocation", name: "Online", url: `${url}#${t.id}` },
          }
        : t.location
          ? { location: { "@type": "Place", name: t.location } }
          : {}),
      ...(t.image ? { image: SITE.url + t.image.src } : {}),
      ...(t.recordingUrl
        ? { recordedIn: { "@type": "VideoObject", name: t.title.replace(/\.$/, ""), url: t.recordingUrl } }
        : {}),
    })),
    personNode(),
  ]);
}
