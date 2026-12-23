import type { Metadata } from "next";
import { SCOUTHALO_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import Cta from "@/components/Cta";
import { common } from "@/i18n/common";
import { cta } from "@/i18n/cta";

// Not indexed, but its links are still followed. (Next also adds its own
// `noindex` tag to not-found responses; this replaces the inherited default.)
export const notFoundMetadata = (locale: Locale): Metadata => ({
  title: common[locale].notFound.title,
  robots: { index: false, follow: true },
});

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = common[locale].notFound;
  const destinations = [
    { label: cta[locale].home, href: "/" },
    { label: cta[locale].about, href: "/about" },
    { label: cta[locale].building, href: "/building-scouthalo" },
    { label: cta[locale].now, href: "/now" },
  ];

  return (
    <main id="main" className="notfound">
      <div className="container notfound-inner">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.heading}</h1>
        <p className="notfound-text">{t.text}</p>
        <nav className="cta-row" aria-label={t.nav}>
          {destinations.map((d) => (
            <Cta key={d.href} href={href(locale, d.href)} variant="tertiary">
              {d.label}
            </Cta>
          ))}
          {/* Not a ScoutHalo moment, so an ordinary external link */}
          <Cta href={SCOUTHALO_URL} variant="secondary">
            {cta[locale].scouthalo}
          </Cta>
        </nav>
      </div>
    </main>
  );
}
