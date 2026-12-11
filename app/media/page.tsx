import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import AppearanceCard from "@/components/AppearanceCard";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { APPEARANCES, TOPICS } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { mediaGraph } from "@/lib/schema";
import { EMAIL, mailto } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Facundo Franco: Talks, Interviews & Press",
  description:
    "Talks, interviews, and press featuring Facundo Franco, founder and CEO of ScoutHalo, starting with a DataCamp webinar on building ScoutHalo with AI agents. Topics and how to reach him.",
  path: "/media",
});

// Above-the-fold: CSS entrance (reveal-load), same as the other page heroes.
const d = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function MediaPage() {
  return (
    <main id="main" className="talks-page">
      <JsonLd data={mediaGraph(APPEARANCES)} />
      <div className="container">
        <header className="talks-hero">
          <p className="eyebrow reveal-load">Media &amp; appearances</p>
          <h1 className="talks-page-title reveal-load" style={d(80)}>
            Media.
          </h1>
          <p className="talks-intro reveal-load" style={d(140)}>
            Talks, interviews, and press, newest first.
          </p>
        </header>

        <div className="talks-list">
          {APPEARANCES.map((a) => (
            <Reveal key={a.id} as="div">
              <AppearanceCard item={a} />
            </Reveal>
          ))}
        </div>

        <Reveal as="section" className="media-topics" id="topics">
          <p className="eyebrow">Topics</p>
          <h2 className="profile-heading">What I talk about.</h2>
          <ul className="role-list">
            {TOPICS.map((t) => (
              <li key={t.title}>
                <p className="role-title">{t.title}</p>
                <p className="role-focus">
                  {t.text}
                  {"link" in t ? (
                    <>
                      {" "}
                      <Link href={t.link.href}>
                        {t.link.label} →
                      </Link>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>

          <div className="talks-invite">
            <span>For interviews, podcasts, and talks:</span>
            <span className="role-cta">
              <a href={mailto("Interview or speaking request")}>{EMAIL}</a>
            </span>
            <Link href="/about#press" className="cta-link cta-link-quiet">
              Bio and photos →
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
