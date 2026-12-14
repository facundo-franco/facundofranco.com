import type { Locale } from "@/lib/i18n";
import { TV } from "@/lib/tv-interview";
import { tvInterview } from "@/i18n/tv-interview";

// "Watch the full interview": the three YouTube parts as plain external links
// (no embedded players), with the language note.
export default function FullInterviewLinks({
  locale,
  className,
  headingLevel = 2,
}: {
  locale: Locale;
  className?: string;
  headingLevel?: 2 | 3;
}) {
  const t = tvInterview[locale];
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <section className={className} aria-labelledby={`full-interview-${headingLevel}`}>
      <Heading className="tv-full-title" id={`full-interview-${headingLevel}`}>
        {t.fullTitle}
      </Heading>
      <p className="tv-full-intro">
        {t.fullIntro} {t.languageNote}
        {TV.englishSubtitles ? ` ${t.subtitlesNote}` : ""}
      </p>
      <ol className="tv-parts">
        {TV.parts.map((p) => (
          <li key={p.n}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="tv-part">
              <span className="tv-part-n">
                {t.part} {p.n}
              </span>
              <span className="tv-part-meta">
                {TV.program}
                {p.from ? ` · ${t.from} ${p.from}` : ""}
              </span>
              <span className="tv-part-where">{t.onYouTube} ↗</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
