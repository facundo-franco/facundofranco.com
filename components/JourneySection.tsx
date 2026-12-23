import Image from "next/image";
import Link from "next/link";
import { journey } from "@/lib/journey";
import { href, type Locale } from "@/lib/i18n";
import { home } from "@/i18n/home";
import { cta } from "@/i18n/cta";
import Cta from "./Cta";
import SectionHeader from "./SectionHeader";

// The founder timeline: one line from the first operating job to what comes next.
// A horizontal rail on desktop, a vertical list on mobile. Each stop links to
// its full story. The rail fits its container at every width, so it is not a
// keyboard-focusable scroll region.
export default function JourneySection({ locale }: { locale: Locale }) {
  const t = home[locale].journey;
  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          titleId="journey-title"
          intro={t.intro}
        />

        <div className="journey-track">
          <ol className="journey-list">
            {journey(locale).map((m) => (
              <li key={m.id} className={`journey-stop${m.next ? " journey-stop-next" : ""}`}>
                <p className="journey-when">{m.when}</p>
                <div className="journey-media" aria-hidden={m.image ? undefined : true}>
                  {m.image ? (
                    <Image
                      src={m.image.src}
                      alt={m.image.alt}
                      fill
                      sizes="(max-width: 720px) 88px, 180px"
                      className={m.image.contain ? "journey-media-contain" : undefined}
                      style={m.image.position ? { objectPosition: m.image.position } : undefined}
                    />
                  ) : m.place ? (
                    <span className="journey-place">
                      <span className="journey-place-name">{m.place.name}</span>
                      <span className="journey-place-coords">
                        <span>{m.place.lat}</span> <span>{m.place.lon}</span>
                      </span>
                    </span>
                  ) : null}
                </div>
                <h3 className="journey-title">
                  {/* The whole stop is clickable through this link */}
                  <Link href={href(locale, m.href)} className="journey-link">
                    {m.title}
                  </Link>
                </h3>
                <p className="journey-text">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="cta-row journey-ctas">
          <Cta href={href(locale, "/about")} variant="tertiary">
            {cta[locale].about}
          </Cta>
          <Cta href={href(locale, "/building-scouthalo")} variant="tertiary">
            {cta[locale].building}
          </Cta>
        </div>
      </div>
    </section>
  );
}
