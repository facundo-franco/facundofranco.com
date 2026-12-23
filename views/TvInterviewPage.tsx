import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Cta from "@/components/Cta";
import FullInterviewLinks from "@/components/FullInterviewLinks";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { tvInterviewGraph } from "@/lib/schema";
import { href, type Locale } from "@/lib/i18n";
import { TV, TV_ANCHOR, TV_PATH, tvClock, tvImageUrl, tvVideoUrl, tvYear } from "@/lib/tv-interview";
import { cta } from "@/i18n/cta";
import { tvInterview } from "@/i18n/tv-interview";

// /media/tv-interview-2026: the watch page for the excerpt of the Hasta el
// Hueso interview. The video is the page's main content, in a native player
// (no autoplay), present in the server HTML so search engines find it.
export function metadataFor(locale: Locale): Metadata {
  const t = tvInterview[locale];
  const base = pageMetadata({
    locale,
    title: t.meta.title,
    description: t.meta.description,
    path: TV_PATH,
  });
  const image = { url: tvImageUrl(), width: TV.image.width, height: TV.image.height, alt: t.imageAlt };
  return {
    ...base,
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
    openGraph: {
      ...base.openGraph,
      type: "video.other",
      images: [image],
      videos: [
        {
          url: tvVideoUrl(),
          secureUrl: tvVideoUrl(),
          type: TV.video.type,
          width: TV.video.width,
          height: TV.video.height,
        },
      ],
    },
    twitter: { ...base.twitter, card: "summary_large_image", images: [image] },
  };
}

const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function TvInterviewPage({ locale }: { locale: Locale }) {
  const t = tvInterview[locale];

  return (
    <main id="main" className="talks-page tv-page">
      <JsonLd
        data={tvInterviewGraph({
          locale,
          title: t.meta.title,
          description: t.meta.description,
          videoName: t.videoName,
          videoDescription: t.videoDescription,
          imageCaption: t.imageCaption,
          breadcrumb: t.breadcrumb,
        })}
      />
      <div className="container">
        <header className="talks-hero tv-hero">
          <nav className="tv-breadcrumb reveal-load" aria-label="Breadcrumb">
            <Link href={href(locale, "/media")}>{t.breadcrumb.media}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t.breadcrumb.here}</span>
          </nav>
          <p className="eyebrow reveal-load" style={d(60)}>
            {t.eyebrow}
          </p>
          <h1 className="talks-page-title reveal-load" style={d(100)}>
            {t.title}
          </h1>
          <p className="talks-intro reveal-load" style={d(140)}>
            {t.intro}
          </p>
        </header>

        <figure className="tv-watch reveal-load" style={d(200)}>
          <p className="tv-watch-badges">
            <span className="tv-watch-badge">{t.excerptBadge}</span>
            <span>{tvClock()}</span>
            <span>{t.spanishAudio}</span>
          </p>
          <div className="tv-watch-frame">
            <video
              className="tv-video"
              controls
              playsInline
              preload="metadata"
              poster={TV.image.src}
              width={TV.video.width}
              height={TV.video.height}
              aria-label={t.videoLabel}
            >
              <source src={TV.video.src} type={TV.video.type} />
            </video>
          </div>
          <figcaption className="profile-photo-caption">{t.caption}</figcaption>
        </figure>

        <div className="tv-body">
          <Reveal as="section" className="tv-about">
            <h2 className="profile-heading">{t.aboutTitle}</h2>
            {t.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <dl className="talk-facts tv-facts">
              <div>
                <dt>{t.facts.program}</dt>
                <dd>{TV.program}</dd>
              </div>
              <div>
                <dt>{t.facts.broadcaster}</dt>
                <dd>
                  {TV.broadcaster}, {TV.country[locale]}
                </dd>
              </div>
              <div>
                <dt>{t.facts.year}</dt>
                <dd>
                  <time dateTime={TV.year}>{tvYear(locale)}</time>
                </dd>
              </div>
              <div>
                <dt>{t.facts.language}</dt>
                <dd>{t.facts.languageValue}</dd>
              </div>
              <div>
                <dt>{t.facts.length}</dt>
                <dd>{tvClock()}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal as="div">
            <FullInterviewLinks locale={locale} className="tv-full" />
          </Reveal>

          <Reveal as="div" className="tv-related">
            <nav aria-label={t.related}>
            <p className="eyebrow">{t.related}</p>
            <ul>
              {[
                { href: "/building-scouthalo", label: cta[locale].building },
                { href: "/engineering", label: cta[locale].engineering },
                { href: "/about", label: cta[locale].about },
                { href: `/media#${TV_ANCHOR}`, label: cta[locale].media },
              ].map((l) => (
                <li key={l.href}>
                  <Cta href={href(locale, l.href)} variant="tertiary">
                    {l.label}
                  </Cta>
                </li>
              ))}
            </ul>
            </nav>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
