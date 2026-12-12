import type { Metadata } from "next";
import Link from "next/link";
import { NAV, SCOUTHALO_URL } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";
import { common } from "@/i18n/common";

// Not indexed, but its links are still followed. (Next also adds its own
// `noindex` tag to not-found responses; this replaces the inherited default.)
export const notFoundMetadata = (locale: Locale): Metadata => ({
  title: common[locale].notFound.title,
  robots: { index: false, follow: true },
});

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = common[locale].notFound;
  const destinations = [
    { label: t.home, href: "/" },
    ...NAV.filter((n) => n.kind === "page" && n.href !== "/engineering").map((n) => ({
      label: n.label[locale],
      href: n.href,
    })),
  ];

  return (
    <main id="main" className="notfound">
      <div className="container notfound-inner">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.heading}</h1>
        <p className="notfound-text">{t.text}</p>
        <nav className="cta-row" aria-label={t.nav}>
          {destinations.map((d) => (
            <Link key={d.href} href={href(locale, d.href)} className="cta-link">
              {d.label} →
            </Link>
          ))}
          <a
            href={SCOUTHALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-link cta-link-quiet"
          >
            scouthalo.com ↗
          </a>
        </nav>
      </div>
    </main>
  );
}
