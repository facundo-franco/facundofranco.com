import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import AppearanceCard from "@/components/AppearanceCard";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import TvInterviewCard from "@/components/TvInterviewCard";
import { appearances } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { mediaGraph } from "@/lib/schema";
import { EMAIL, mailto } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { media } from "@/i18n/media";
import { TV_ANCHOR } from "@/lib/tv-interview";

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: media[locale].meta.title,
    description: media[locale].meta.description,
    path: "/media",
  });

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function MediaPage({ locale }: { locale: Locale }) {
  const t = media[locale];
  const items = appearances(locale);

  return (
    <main id="main" className="talks-page">
      <JsonLd data={mediaGraph(items, locale)} />
      <div className="container">
        <header className="talks-hero">
          <p className="eyebrow reveal-load">{t.eyebrow}</p>
          <h1 className="talks-page-title reveal-load" style={d(80)}>
            {t.title}
          </h1>
          <p className="talks-intro reveal-load" style={d(140)}>
            {t.intro}
          </p>
        </header>

        <div className="talks-list">
          {items.map((a) => (
            <Reveal key={a.id} as="div">
              {a.id === TV_ANCHOR ? (
                <TvInterviewCard locale={locale} />
              ) : (
                <AppearanceCard item={a} locale={locale} />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal as="section" className="media-topics" id="topics">
          <p className="eyebrow">{t.topicsEyebrow}</p>
          <h2 className="profile-heading">{t.topicsTitle}</h2>
          <ul className="role-list">
            {t.topics.map((topic) => (
              <li key={topic.title}>
                <p className="role-title">{topic.title}</p>
                <p className="role-focus">
                  {topic.text}
                  {topic.link ? (
                    <>
                      {" "}
                      <Link href={href(locale, topic.link.href)}>{topic.link.label} →</Link>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>

          <div className="talks-invite">
            <span>{t.invite}</span>
            <span className="role-cta">
              <a href={mailto("Interview or speaking request")}>{EMAIL}</a>
            </span>
            <Link href={href(locale, "/about#press")} className="cta-link cta-link-quiet">
              {t.bio}
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
