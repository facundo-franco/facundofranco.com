import Link from "next/link";
import type { ReactNode } from "react";

// The site's one call-to-action component. Styles: "Calls to action" in
// styles/globals.css. Labels for shared destinations: i18n/cta.ts.
//
//   primary    solid cyan. ScoutHalo only, one per section.
//   secondary  dark outlined. Other projects, external resources, contact.
//   tertiary   text link. Internal navigation.
//
// The arrow follows from the destination, so labels never include one:
// "→" stays on this site, "↗" leaves it (another site, or the mail app).
type Props = {
  href: string;
  variant: "primary" | "secondary" | "tertiary";
  children: ReactNode;
  /** For external links. Defaults to "noopener noreferrer". */
  rel?: string;
  hrefLang?: string;
};

export default function Cta({ href, variant, children, rel = "noopener noreferrer", hrefLang }: Props) {
  const web = /^https?:/.test(href);
  const leaves = web || href.startsWith("mailto:");
  const className = `cta cta-${variant}`;
  const content = (
    <>
      <span className="cta-label">{children}</span>
      {/* U+FE0E keeps iOS from drawing ↗ as an emoji */}
      <span className={`cta-arrow${leaves ? " cta-arrow-out" : ""}`} aria-hidden="true">
        {leaves ? "↗\uFE0E" : "→"}
      </span>
    </>
  );

  // Pages of this site go through next/link; same-page anchors and email don't.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} hrefLang={hrefLang} className={className} {...(web ? { target: "_blank", rel } : {})}>
      {content}
    </a>
  );
}
