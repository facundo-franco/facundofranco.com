import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { aboutGraph } from "@/lib/schema";
import { BIO_L, EMAIL, ROLE_L, SCOUTHALO_URL, mailto } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { about } from "@/i18n/about";

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: about[locale].meta.title,
    description: about[locale].meta.description,
    path: "/about",
    ogType: "profile",
  });

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// One chapter of the personal story: label, heading, copy. Chapters flow as a
// single reading column rather than full-height sections.
function Chapter({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal as="section" className="profile-chapter" id={id}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="profile-heading">{title}</h2>
      <div className="profile-body">{children}</div>
    </Reveal>
  );
}

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = about[locale];
  const p = t.press;

  return (
    <main id="main" className="profile">
      <JsonLd data={aboutGraph(locale)} />
      {/* Intro left, Buenos Aires portrait right; stacks on narrow screens */}
      <div className="about-hero">
        <header className="profile-hero">
          <p className="eyebrow reveal-load">{t.eyebrow}</p>
          <h1 className="profile-title reveal-load" style={d(80)}>
            Facundo Franco.
          </h1>
          <p className="profile-role reveal-load" style={d(140)}>
            {ROLE_L[locale]}.
          </p>
          <p className="profile-intro reveal-load" style={d(200)}>
            {t.intro}
          </p>
        </header>

        <figure className="about-hero-photo reveal-load" style={d(260)}>
          <div className="profile-photo-card">
            <Image
              src="/images/facundo-franco-about.jpg"
              alt={t.photoAlt}
              width={1578}
              height={1475}
              // Rendered ~190-280px wide; 64vw tracks it on phones.
              sizes="(max-width: 480px) 64vw, 300px"
              quality={75}
              priority
              fetchPriority="high"
            />
          </div>
          <figcaption className="profile-photo-caption">{t.photoCaption}</figcaption>
        </figure>
      </div>

      <div className="profile-container">
        {/* The short version, before the long one: facts from the chapters below */}
        <Reveal as="section" className="glance">
          <p className="eyebrow">{t.glanceLabel}</p>
          <dl className="glance-list">
            {t.glance.map((g) => (
              <div key={g.term}>
                <dt>{g.term}</dt>
                <dd>{g.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {t.chapters.map((c) => (
          <Chapter key={c.id} id={c.id} eyebrow={c.eyebrow} title={c.title}>
            {c.body}
          </Chapter>
        ))}

        {/* Hand-off to the ScoutHalo build story on /building-scouthalo */}
        <Reveal as="aside" className="profile-next">
          <p className="eyebrow">{t.next.eyebrow}</p>
          <h2 className="profile-heading">{t.next.title}</h2>
          <p className="profile-next-text">{t.next.text}</p>
          <div className="cta-row">
            <Link href={href(locale, "/building-scouthalo")} className="cta-link">
              {t.next.story}
            </Link>
            <Link href={href(locale, "/engineering")} className="cta-link cta-link-quiet">
              {t.next.build}
            </Link>
            <a
              href={SCOUTHALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link cta-link-quiet"
            >
              {t.next.visit}
            </a>
          </div>
        </Reveal>

        {/* For journalists, hosts and organizers: the bio in the third person,
            photos and logo to download, and who to write to. */}
        <Reveal as="section" className="profile-chapter" id="press">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 className="profile-heading">{p.title}</h2>
          <p className="profile-next-text">{p.text}</p>
          <dl className="glance-list press-list">
            <div>
              <dt>{p.oneLine}</dt>
              <dd>{BIO_L[locale].line}</dd>
            </div>
            <div>
              <dt>{p.shortBio}</dt>
              <dd>{BIO_L[locale].bio}</dd>
            </div>
            <div>
              <dt>{p.photos}</dt>
              <dd className="role-cta press-downloads">
                <a href="/images/facundo-franco-founder-scouthalo.png" download="facundo-franco-portrait.png">
                  {p.portrait}
                </a>
                <a href="/images/facundo-franco-about.jpg" download="facundo-franco-buenos-aires-2026.jpg">
                  {p.buenosAires}
                </a>
              </dd>
            </div>
            <div>
              <dt>{p.logo}</dt>
              <dd className="role-cta press-downloads">
                <a href="/press/scouthalo-logo.png" download="scouthalo-logo.png">
                  {p.logoFile}
                </a>
              </dd>
            </div>
            <div>
              <dt>{p.contact}</dt>
              <dd className="role-cta">
                <a href={mailto("Press")}>{EMAIL}</a>
              </dd>
            </div>
          </dl>
          <div className="cta-row">
            <Link href={href(locale, "/media")} className="cta-link">
              {p.more}
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
