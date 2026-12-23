import { EMAIL, SOCIALS, mailto } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { home } from "@/i18n/home";
import { cta } from "@/i18n/cta";
import Cta from "./Cta";
import SectionHeader from "./SectionHeader";

// Who I want to hear from, and how (copy in i18n/home.ts). Email subjects
// stay in English, so messages are easy to triage.
const AUDIENCE_HREF: Record<string, string> = {
  investors: mailto("Investing in ScoutHalo"),
  "founding-team": "/now#team",
  founders: mailto("Hello"),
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
              <Cta
                href={href(locale, AUDIENCE_HREF[a.id])}
                variant={AUDIENCE_HREF[a.id].startsWith("/") ? "tertiary" : "secondary"}
              >
                {a.cta}
              </Cta>
            </li>
          ))}
        </ul>

        <div className="contact-direct">
          <p className="contact-direct-label">{t.email}</p>
          <a href={mailto()} className="contact-email">
            {EMAIL}
          </a>
          {linkedin ? (
            <Cta href={linkedin} variant="secondary" rel="me noopener noreferrer">
              {t.linkedin}
            </Cta>
          ) : null}
          <Cta href={href(locale, "/about#press")} variant="tertiary">
            {cta[locale].press}
          </Cta>
        </div>
      </div>
    </section>
  );
}
