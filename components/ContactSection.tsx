import Link from "next/link";
import { EMAIL, SOCIALS, mailto } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { home } from "@/i18n/home";
import SectionHeader from "./SectionHeader";

// Who I want to hear from, and how (copy in i18n/home.ts). Email subjects
// stay in English, so messages are easy to triage.
const CTA: Record<string, { href: string; internal?: boolean }> = {
  investors: { href: mailto("Investing in ScoutHalo") },
  "founding-team": { href: "/now#team", internal: true },
  founders: { href: mailto("Hello") },
};

const linkedin = SOCIALS.find((s) => s.label === "LinkedIn")?.href;

export default function ContactSection({ locale }: { locale: Locale }) {
  const t = home[locale].contact;
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          titleId="contact-title"
          intro={t.intro}
        />

        <ul className="contact-grid">
          {t.audiences.map((a) => (
            <li key={a.id} className="contact-card">
              <p className="contact-label">{a.label}</p>
              <h3 className="contact-title">{a.title}</h3>
              <p className="contact-text">{a.text}</p>
              {CTA[a.id].internal ? (
                <Link href={href(locale, CTA[a.id].href)} className="cta-link">
                  {a.cta} →
                </Link>
              ) : (
                <a href={CTA[a.id].href} className="cta-link">
                  {a.cta} →
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="contact-direct">
          <p className="contact-direct-label">{t.email}</p>
          <a href={mailto()} className="contact-email">
            {EMAIL}
          </a>
          {linkedin ? (
            <a href={linkedin} target="_blank" rel="me noopener noreferrer" className="cta-link cta-link-quiet">
              {t.linkedin}
            </a>
          ) : null}
          <Link href={href(locale, "/about#press")} className="cta-link cta-link-quiet">
            {t.press}
          </Link>
        </div>
      </div>
    </section>
  );
}
