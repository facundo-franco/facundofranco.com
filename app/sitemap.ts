import type { MetadataRoute } from "next";
import { PAGE_UPDATED, SITE } from "@/lib/site";
import { getPublishedArticles } from "@/lib/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const route = (
    path: keyof typeof PAGE_UPDATED,
    changeFrequency: "monthly" | "yearly",
    priority: number
  ) => ({
    url: `${SITE.url}${path}`,
    lastModified: PAGE_UPDATED[path],
    changeFrequency,
    priority,
  });

  // The portraits, listed with the pages that show them, for image search.
  const img = (path: string) => [`${SITE.url}${path}`];

  const routes: MetadataRoute.Sitemap = [
    { ...route("/", "monthly", 1), images: img(SITE.ogImage) },
    route("/building-scouthalo", "monthly", 0.8),
    route("/engineering", "monthly", 0.8),
    { ...route("/about", "monthly", 0.8), images: img("/images/facundo-franco-about.jpg") },
    route("/now", "monthly", 0.8),
    route("/media", "monthly", 0.7),
    route("/privacy", "yearly", 0.3),
  ];

  // Only published articles — drafts are never listed.
  const articles: MetadataRoute.Sitemap = getPublishedArticles().map((a) => ({
    url: `${SITE.url}/writing/${a.slug}`,
    lastModified: a.updatedAt ?? a.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...routes, ...articles];
}
