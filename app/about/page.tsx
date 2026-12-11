import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { aboutGraph } from "@/lib/schema";
import { BIO, BIO_LINE, EMAIL, ROLE, SCOUTHALO_URL, mailto } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: `About Facundo Franco — ${ROLE}`,
  description:
    "Facundo Franco's path from Punta del Este, Uruguay, through university, years of experiments and e-commerce operations, to building ScoutHalo full-time.",
  path: "/about",
  ogType: "profile",
});

// At a glance: only facts this site already tells (the chapters below, the
// story, /media).
const GLANCE = [
  { term: "Born", value: "Montevideo, 2001" },
  { term: "Grew up", value: "Punta del Este, Uruguay" },
  { term: "Studied", value: "Business at the University of Palermo, Buenos Aires · one semester" },
  { term: "Learned to build", value: "Software development, self-taught on Udemy · about 20 projects, 2023–2024" },
  { term: "Operated", value: "E-commerce on Mercado Libre, Montevideo · about a year and a half" },
  { term: "Now", value: `${ROLE}, full-time` },
  {
    term: "Spoke",
    value: (
      <span className="role-cta">
        <Link href="/media">First public talk, a DataCamp webinar · September 2026</Link>
      </span>
    ),
  },
  { term: "Based", value: "Currently based in Uruguay. Next stop: San Francisco." },
] as const;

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

export default function AboutPage() {
  return (
    <main id="main" className="profile">
      <JsonLd data={aboutGraph()} />
      {/* Intro left, Buenos Aires portrait right; stacks on narrow screens */}
      <div className="about-hero">
        <header className="profile-hero">
          <p className="eyebrow reveal-load">About</p>
          <h1 className="profile-title reveal-load" style={d(80)}>
            Facundo Franco.
          </h1>
          <p className="profile-role reveal-load" style={d(140)}>
            {ROLE}.
          </p>
          <p className="profile-intro reveal-load" style={d(200)}>
            I grew up in Uruguay and took a fairly unconventional path into building companies.
            This is the short version of how I got here.
          </p>
        </header>

        <figure className="about-hero-photo reveal-load" style={d(260)}>
          <div className="profile-photo-card">
            <Image
              src="/images/facundo-franco-about.jpg"
              alt="Facundo Franco standing on a city street, with white apartment buildings behind him."
              width={1578}
              height={1475}
              // Rendered ~190-280px wide; 64vw tracks it on phones.
              sizes="(max-width: 480px) 64vw, 300px"
              quality={75}
              priority
              fetchPriority="high"
            />
          </div>
          <figcaption className="profile-photo-caption">Buenos Aires, Argentina — 2026</figcaption>
        </figure>
      </div>

      <div className="profile-container">
        {/* The short version, before the long one: facts from the chapters below */}
        <Reveal as="section" className="glance">
          <p className="eyebrow">
            At a glance
          </p>
          <dl className="glance-list">
            {GLANCE.map((g) => (
              <div key={g.term}>
                <dt>{g.term}</dt>
                <dd>{g.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Chapter id="the-beginning" eyebrow="01 · The beginning" title="Growing up in Uruguay.">
          <p>
            I was born in Montevideo in 2001 and grew up in Punta del Este, where my family moved
            when I was very young.
          </p>
          <p>
            I was fortunate to have a good childhood. I went to private school, learned English
            from an early age, and spent a lot of time playing and competing in tennis.
          </p>
          <p>
            We also traveled frequently, particularly to the United States. I got to experience
            places like New York, California, and Miami while I was still young. Looking back,
            that exposure had a much bigger impact on me than I understood at the time. Seeing
            different places, cultures, and ways of living expanded my idea of what was possible
            beyond Uruguay.
          </p>
          <p>
            I wasn&apos;t an especially consistent student. Some years I did well, others I
            didn&apos;t. But I was always drawn to particular subjects, especially history and
            geography. I was much more interested in understanding the world than in being good
            at school for its own sake.
          </p>
          <aside className="profile-pullquote" aria-label="Why ScoutHalo">
            <p>
              In a way, ScoutHalo is an extension of that curiosity: an attempt to make the
              physical world easier to search and understand.
            </p>
          </aside>
        </Chapter>

        <Chapter id="the-reset" eyebrow="02 · The reset" title="Three days in Buenos Aires.">
          <p>
            After high school, I planned to move to Buenos Aires with a friend and study business
            at the University of Palermo. I wanted the degree, but more than anything, I wanted
            to leave home and experience life somewhere new.
          </p>
          <p>I moved into the apartment.</p>
          <p>Three days later, the pandemic hit.</p>
          <p>
            My parents called and told me to come home. I remember getting off the ferry in
            Colonia and seeing their faces. They could tell how frustrated I was. I had been
            waiting for that independence, and suddenly I was back in my childhood bedroom
            taking university classes through a screen.
          </p>
          <p>
            It didn&apos;t last long. I struggled with online university and left after the first
            semester.
          </p>
          <p>
            But I wasn&apos;t interested in doing nothing. I was taking courses on my own, reading
            constantly, and becoming increasingly interested in business and entrepreneurship.
          </p>
          <p>That became the beginning of a very different education.</p>
          <p>
            I tried e-commerce. I imported products into Uruguay and sold them locally. I worked
            on businesses with friends, explored services, tried to patent ideas, and
            experimented with more things than I can probably remember.
          </p>
          <p>Most of them went nowhere. But that period taught me something university hadn&apos;t:</p>
          <p className="profile-emphasis">
            I liked building things, testing ideas, and figuring out how businesses actually
            worked.
          </p>
          <p>
            Around 2023 and 2024, that turned into learning to build software myself. Through
            Udemy courses I worked my way from HTML, CSS and JavaScript to React, Next.js,
            Node.js, Express and MongoDB, and completed about 20 projects along the way,
            including interactive maps built with Leaflet. I also took courses in Photoshop and
            Premiere Pro. There was no degree and no developer job at the end of it, but it
            changed what I believed I could make on my own.{" "}
            <Link href="/engineering#foundation">More on that foundation</Link>.
          </p>
        </Chapter>

        <Chapter
          id="operating"
          eyebrow="03 · Operating"
          title="Learning how a business actually works."
        >
          <p>
            Eventually, around 2024, I moved to Montevideo and got the opportunity to work
            inside an e-commerce business selling through Mercado Libre.
          </p>
          <p>
            It became my first real experience operating a business consistently. Monday through
            Saturday, full days, and plenty of work that followed me beyond normal hours.
          </p>
          <p>
            On a normal day we shipped 30 to 50 orders; on busy days, close to 80. I handled
            pricing, published and maintained a large catalog, wrote listings, managed sales, and
            dealt with customer complaints.
          </p>
          <p>
            When I started, the bottleneck was physical. Finding a single product in the warehouse
            could take up to an hour.
          </p>
          <p>
            The owner gave me a lot of freedom to fix things. I helped reorganize the warehouse and
            the way orders moved from inventory to dispatch. Later, the day&apos;s orders were
            usually prepared for dispatch by around 10:30 or 11 in the morning.
          </p>
          <p>
            That speed protected something that mattered just as much: the account&apos;s
            reputation on Mercado Libre. A late shipment, a cancellation, or a bad customer
            experience wasn&apos;t an abstract metric. Enough mistakes affected the account&apos;s
            standing, its visibility, and ultimately its ability to sell. Improving and protecting
            that reputation was a big part of my job.
          </p>
          <p>
            I spent about a year and a half doing it. It was demanding, but I loved it. For the first
            time, I was seeing how all the pieces of a business connected: pricing,
            merchandising, customers, operations, logistics, and execution.
          </p>
          <p className="profile-emphasis">
            It taught me more about running a business than anything I had done before.
          </p>
        </Chapter>

        <Chapter id="back-home" eyebrow="04 · Back home" title="Figuring out what came next.">
          <p>
            Eventually, I decided to leave Montevideo and return home to Punta del Este. That
            transition wasn&apos;t particularly glamorous.
          </p>
          <p>
            During the following summer, I worked nights as a cashier at a friend&apos;s pub. Most
            shifts started around 8 PM and finished around 6 in the morning.
          </p>
          <p>
            When the season ended, I found myself back at home trying to figure out what came
            next.
          </p>
          <p>
            My interest in AI had started with ChatGPT. Early in 2026, watching people on X build
            real software with AI coding agents, I realised the skills I already had were enough
            to start. An idea I&apos;d written down months earlier was still sitting in my Notes.
            I decided to give it a shot.
          </p>
          <figure className="profile-figure">
            <div className="profile-figure-frame">
              <Image
                src="/images/scouthalo-original-note-october-2025.webp"
                alt="Screenshot of the original iPhone note, dated 9 October 2025, reading: “App para encontrar lugares especificos para cada creador de contenido.”"
                width={924}
                height={2000}
                sizes="220px"
                quality={90}
              />
            </div>
            <figcaption className="profile-photo-caption">The note — 9 October 2025</figcaption>
          </figure>
        </Chapter>

        {/* Hand-off to the ScoutHalo build story on /building-scouthalo */}
        <Reveal as="aside" className="profile-next">
          <p className="eyebrow">Next</p>
          <h2 className="profile-heading">Building ScoutHalo.</h2>
          <p className="profile-next-text">
            How that note became ScoutNYC in March 2026, then ScoutHalo, and why I decided to work
            on it full-time.
          </p>
          <div className="cta-row">
            <Link href="/building-scouthalo" className="cta-link">
              Building ScoutHalo →
            </Link>
            <Link href="/engineering" className="cta-link cta-link-quiet">
              How I build →
            </Link>
            <a
              href={SCOUTHALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-link cta-link-quiet"
            >
              Visit ScoutHalo ↗
            </a>
          </div>
        </Reveal>

        {/* For journalists, hosts and organizers: the bio in the third person,
            photos and logo to download, and who to write to. */}
        <Reveal as="section" className="profile-chapter" id="press">
          <p className="eyebrow">Press</p>
          <h2 className="profile-heading">Bio and photos.</h2>
          <p className="profile-next-text">
            For articles, interviews, and event pages. Use the version that fits.
          </p>
          <dl className="glance-list press-list">
            <div>
              <dt>One line</dt>
              <dd>{BIO_LINE}</dd>
            </div>
            <div>
              <dt>Short bio</dt>
              <dd>{BIO}</dd>
            </div>
            <div>
              <dt>Photos</dt>
              <dd className="role-cta press-downloads">
                <a href="/images/facundo-franco-founder-scouthalo.png" download="facundo-franco-portrait.png">
                  Portrait · PNG, 1254 × 1254
                </a>
                <a href="/images/facundo-franco-about.jpg" download="facundo-franco-buenos-aires-2026.jpg">
                  Buenos Aires, 2026 · JPG, 1578 × 1475
                </a>
              </dd>
            </div>
            <div>
              <dt>Logo</dt>
              <dd className="role-cta press-downloads">
                <a href="/press/scouthalo-logo.png" download="scouthalo-logo.png">
                  ScoutHalo · PNG, 1254 × 1254
                </a>
              </dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd className="role-cta">
                <a href={mailto("Press")}>{EMAIL}</a>
              </dd>
            </div>
          </dl>
          <div className="cta-row">
            <Link href="/media" className="cta-link">
              Talks, interviews, and press →
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
