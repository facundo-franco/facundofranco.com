import type { MetadataRoute } from "next";
import { PAGE_UPDATED, SITE } from "@/lib/site";
import { LOCALES, href } from "@/lib/i18n";
import { languageAlternates } from "@/lib/metadata";
import { getPublishedArticles } from "@/lib/writing";
import { TV, TV_PATH, tvImageUrl, tvVideoUrl } from "@/lib/tv-interview";
import { tvInterview } from "@/i18n/tv-interview";

// Next writes sitemap text as-is, so escape it here.
const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default function sitemap(): MetadataRoute.Sitemap {
  // Every page in every language, each entry listing all its language
  // versions (hreflang), so search engines pair /about with /es/about.
  const route = (
    path: keyof typeof PAGE_UPDATED,
    changeFrequency: "monthly" | "yearly",
    priority: number,
    images?: string[]
  ): MetadataRoute.Sitemap =>
    LOCALES.map((locale) => ({
      url: SITE.url + href(locale, path),
      lastModified: PAGE_UPDATED[path],
      changeFrequency,
      priority,
      alternates: { languages: languageAlternates(path) },
      ...(images ? { images: images.map((i) => SITE.url + i) } : {}),
    }));

  const routes: MetadataRoute.Sitemap = [
    // The portraits, listed with the pages that show them, for image search.
    ...route("/", "monthly", 1, [SITE.ogImage]),
    ...route("/building-scouthalo", "monthly", 0.8),
    ...route("/engineering", "monthly", 0.8),
    ...route("/about", "monthly", 0.8, ["/images/facundo-franco-about.jpg"]),
    ...route("/now", "monthly", 0.8),
    ...route("/media", "monthly", 0.7, [TV.image.src, "/images/datacamp-session-live.png"]),
    // The TV interview's watch page, in both languages: the excerpt and its
    // still, for Google Videos and Google Images.
    ...LOCALES.map((locale) => ({
      url: SITE.url + href(locale, TV_PATH),
      lastModified: PAGE_UPDATED[TV_PATH],
      changeFrequency: "yearly" as const,
      priority: 0.7,
      alternates: { languages: languageAlternates(TV_PATH) },
      images: [tvImageUrl()],
      videos: [
        {
          title: xml(tvInterview[locale].videoName),
          description: xml(tvInterview[locale].videoDescription),
          thumbnail_loc: tvImageUrl(),
          content_loc: tvVideoUrl(),
          duration: TV.video.seconds,
          publication_date: TV.uploadDate,
          family_friendly: "yes" as const,
          uploader: { info: `${SITE.url}/`, content: "Facundo Franco" },
        },
      ],
    })),
    ...route("/privacy", "yearly", 0.3),
  ];

  // Only published articles — drafts are never listed. English only.
  const articles: MetadataRoute.Sitemap = getPublishedArticles().map((a) => ({
    url: `${SITE.url}/writing/${a.slug}`,
    lastModified: a.updatedAt ?? a.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...routes, ...articles];
}
