import type { MetadataRoute } from "next";
import { PAGE_UPDATED, SITE } from "@/lib/site";
import { LOCALES, href } from "@/lib/i18n";
import { languageAlternates } from "@/lib/metadata";
import { getPublishedArticles } from "@/lib/writing";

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
    ...route("/media", "monthly", 0.7),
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
