import Cta from "@/components/Cta";
import VideoFacade from "@/components/VideoFacade";
import { href, type Locale } from "@/lib/i18n";
import { TV, TV_ANCHOR, TV_PATH, tvClock, tvYear } from "@/lib/tv-interview";
import { tvInterview } from "@/i18n/tv-interview";
import FullInterviewLinks from "@/components/FullInterviewLinks";

// The television interview on /media: the excerpt as the card's featured
// video, the facts, a link to its own watch page, and the full interview on
// YouTube underneath.
export default function TvInterviewCard({ locale }: { locale: Locale }) {
  const t = tvInterview[locale];
  const pageHref = href(locale, TV_PATH);

  return (
    <article className="talk-card tv-card" id={TV_ANCHOR}>
      <div className="talk-text">
        <p className="talk-kicker">
          <span className="talk-host">{TV.broadcaster}</span>
          <span className="talk-format">{t.card.format}</span>
        </p>
        <h2 className="talk-title">{t.card.title}</h2>
        <p className="talk-summary">{t.card.summary}</p>

        <dl className="talk-facts">
          <div>
            <dt>{t.facts.program}</dt>
            <dd>{TV.program}</dd>
          </div>
          <div>
            <dt>{t.facts.broadcaster}</dt>
            <dd>
              {TV.broadcaster}, {TV.country[locale]}
            </dd>
          </div>
          <div>
            <dt>{t.facts.year}</dt>
            <dd>
              <time dateTime={TV.year}>{tvYear(locale)}</time>
            </dd>
          </div>
        </dl>

        <div className="cta-row">
          <Cta href={pageHref} variant="tertiary">
            {t.card.watchPage}
          </Cta>
        </div>
      </div>

      <figure className="talk-figure tv-figure">
        <VideoFacade
          video={TV.video}
          image={TV.image}
          alt={t.imageAlt}
          label={t.videoLabel}
          playLabel={`${t.card.play} (${tvClock()}, ${t.spanishAudio})`}
          pageHref={pageHref}
          badges={[t.excerptBadge, tvClock()]}
        />
        <figcaption className="profile-photo-caption">{t.caption}</figcaption>
      </figure>

      <FullInterviewLinks locale={locale} className="tv-full tv-full-card" headingLevel={3} />
    </article>
  );
}
