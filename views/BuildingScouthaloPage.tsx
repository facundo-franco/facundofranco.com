import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import StoryCarousel from "@/components/StoryCarousel";
import type { CarouselSlide } from "@/components/StoryCarousel";
import StoryChapter from "@/components/StoryChapter";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { storyGraph } from "@/lib/schema";
import { PAGE_UPDATED, SCOUTHALO_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { story } from "@/i18n/building-scouthalo";

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: story[locale].pageTitle,
    description: story[locale].description,
    path: "/building-scouthalo",
    ogType: "article",
  });

// Original ScoutNYC screenshots, in story order: landing page first. Alt text
// is in i18n/building-scouthalo.tsx, in the same order.
const SCOUTNYC_SRCS = [
  "/images/scoutnyc-01-landing.webp",
  "/images/scoutnyc-02-how-it-works.webp",
  "/images/scoutnyc-03-the-problem.webp",
  "/images/scoutnyc-04-the-solution.webp",
  "/images/scoutnyc-05-nyc-locations.webp",
];

// Each chapter's figure, by chapter id; alt and caption come from the copy.
const FIGURES: Record<string, { src: string; width: number; height: number; priority?: boolean }> = {
  "the-idea": {
    src: "/images/scouthalo-original-note-october-2025.webp",
    width: 924,
    height: 2000,
    priority: true,
  },
  "all-in": { src: "/images/scouthalo-build-room-uruguay-2026.jpg", width: 1500, height: 2000 },
  incorporated: { src: "/images/scouthalo-inc-delaware-certificate-2026.webp", width: 900, height: 1067 },
  today: { src: "/images/scouthalo-home-mobile-october-2026.webp", width: 924, height: 1327 },
};

// Above-the-fold: CSS entrance (reveal-load), same as the home hero.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function StoryPage({ locale }: { locale: Locale }) {
  const t = story[locale];

  // First published as /story on 2026-09-23.
  const schema = storyGraph({
    locale,
    headline: t.headline,
    description: t.description,
    image: `${href(locale, "/building-scouthalo")}/opengraph-image.jpg`,
    datePublished: "2026-09-23",
    dateModified: PAGE_UPDATED["/building-scouthalo"],
  });

  const slides: CarouselSlide[] = SCOUTNYC_SRCS.map((src, i) => ({
    src,
    alt: t.slideAlts[i],
    width: 924,
    height: 2000,
  }));

  return (
    <main id="main">
      <JsonLd data={schema} />
      <header className="story-hero">
        <div className="container">
          <p className="eyebrow reveal-load">{t.eyebrow}</p>
          <h1 className="story-hero-title reveal-load" style={d(80)}>
            {t.title}
          </h1>
          <p className="story-hero-intro reveal-load" style={d(160)}>
            {t.intro}
          </p>
          <nav className="story-chronology reveal-load" style={d(220)} aria-label={t.chaptersLabel}>
            <ol>
              {t.chronology.map((c) => (
                <li key={c.href}>
                  <a href={c.href}>
                    <span className="story-chronology-when">{c.when}</span>
                    <span className="story-chronology-what">{c.what}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      {t.chapters.map((c) => {
        const fig = FIGURES[c.id];
        const isLast = c.id === "where-its-going";
        return (
          <StoryChapter
            key={c.id}
            id={c.id}
            eyebrow={c.eyebrow}
            title={c.title}
            lead={c.lead}
            figure={fig && c.figure ? { ...fig, ...c.figure } : undefined}
            aside={
              c.id === "the-first-version" ? (
                <StoryCarousel
                  label={t.carouselLabel}
                  caption={t.carouselCaption}
                  slides={slides}
                  locale={locale}
                />
              ) : undefined
            }
          >
            {c.body}
            {isLast ? (
              <div className="cta-row">
                <a href={SCOUTHALO_URL} target="_blank" rel="noopener noreferrer" className="cta-link">
                  {t.ctas.try}
                </a>
                <Link href={href(locale, "/now")} className="cta-link cta-link-quiet">
                  {t.ctas.now}
                </Link>
                <Link href={href(locale, "/engineering#systems")} className="cta-link cta-link-quiet">
                  {t.ctas.systems}
                </Link>
              </div>
            ) : null}
          </StoryChapter>
        );
      })}
    </main>
  );
}
