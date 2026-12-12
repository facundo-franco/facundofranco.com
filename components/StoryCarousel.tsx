"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, TouchEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { common } from "@/i18n/common";

export type CarouselSlide = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// Minimal framed carousel for historical screenshots: one at a time, prev/next,
// a 1 / N count, swipe on touch. No autoplay. Same frame as the Part 01 figure.
export default function StoryCarousel({
  slides,
  caption,
  label,
  locale,
}: {
  slides: CarouselSlide[];
  caption?: string;
  label: string;
  locale: Locale;
}) {
  const t = common[locale].carousel;
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const last = slides.length - 1;
  const first = slides[0];

  const go = (next: number) => setIndex(Math.max(0, Math.min(last, next)));

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  // Horizontal swipe only; vertical drags keep scrolling the page.
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <figure
      className="chapter-figure story-carousel"
      style={{ "--ratio": first.width / first.height } as CSSProperties}
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="post-preview">
        <div
          className="post-preview-frame chapter-figure-frame story-carousel-frame"
          style={{ aspectRatio: `${first.width} / ${first.height}` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              className={`story-carousel-slide${i === index ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} ${t.of} ${slides.length}`}
              aria-hidden={i !== index}
            >
              {/* Same width as the chapter figures; high quality keeps screenshot text crisp. */}
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes="232px"
                quality={90}
                draggable={false}
              />
            </div>
          ))}

          {/* Quiet arrows on the image itself; each only where there's somewhere to go. */}
          {index > 0 ? (
            <button
              type="button"
              className="story-carousel-arrow story-carousel-arrow-prev"
              onClick={() => go(index - 1)}
              aria-label={t.previous}
            >
              <Chevron direction="left" />
            </button>
          ) : null}
          {index < last ? (
            <button
              type="button"
              className="story-carousel-arrow story-carousel-arrow-next"
              onClick={() => go(index + 1)}
              aria-label={t.next}
            >
              <Chevron direction="right" />
            </button>
          ) : null}
        </div>
      </div>

      {/* The whole row is the caption, so <figcaption> stays a direct child of <figure>. */}
      <figcaption className="story-carousel-meta">
        {caption ? <span className="chapter-caption">{caption}</span> : <span />}
        <span className="story-carousel-count" aria-live="polite">
          {index + 1} / {slides.length}
        </span>
      </figcaption>
    </figure>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="12" height="22" viewBox="0 0 12 22" fill="none" aria-hidden="true">
      <polyline
        points={direction === "left" ? "10,2 2,11 10,20" : "2,2 10,11 2,20"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
