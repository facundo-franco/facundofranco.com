import Image from "next/image";
import type { Appearance } from "@/lib/media";
import type { Locale } from "@/lib/i18n";
import { media } from "@/i18n/media";

// One appearance: outlet and format, title, summary, the facts as a short
// list, and the links that document it (the appearance itself first, then the
// post a screenshot comes from).
export default function AppearanceCard({ item, locale }: { item: Appearance; locale: Locale }) {
  const t = media[locale].card;
  const hasLinks = Boolean(item.url || item.image?.href);

  return (
    <article className="talk-card" id={item.id}>
      <div className="talk-text">
        <p className="talk-kicker">
          <span className="talk-host">{item.outlet}</span>
          <span className="talk-format">{item.format}</span>
        </p>
        <h2 className="talk-title">{item.title}</h2>
        <p className="talk-summary">{item.summary}</p>

        <dl className="talk-facts">
          <div>
            <dt>{item.dateLabel ?? t.date}</dt>
            <dd>
              <time dateTime={item.isoDate}>{item.date}</time>
            </dd>
          </div>
          {item.location ? (
            <div>
              <dt>{t.location}</dt>
              <dd>{item.location}</dd>
            </div>
          ) : null}
          {item.audience ? (
            <div className="talk-fact-audience">
              <dt>{item.audience.label}</dt>
              <dd>{item.audience.value}</dd>
            </div>
          ) : null}
        </dl>

        {hasLinks ? (
          <div className="cta-row">
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="cta-link">
                {item.urlLabel} ↗
              </a>
            ) : null}
            {item.image?.href ? (
              <a
                href={item.image.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`cta-link${item.url ? " cta-link-quiet" : ""}`}
              >
                {item.image.hrefLabel ?? t.viewPost} ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {item.image ? (
        <figure className="talk-figure">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            sizes="(max-width: 720px) 76vw, (max-width: 900px) 66vw, 500px"
            quality={90}
          />
          {item.image.caption ? (
            <figcaption className="profile-photo-caption">{item.image.caption}</figcaption>
          ) : null}
        </figure>
      ) : null}
    </article>
  );
}
