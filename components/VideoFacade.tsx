"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

// A still that becomes the video when clicked. Until then the page holds only
// a plain, crawlable <img> (its permanent URL, not an optimized copy) inside a
// link to the video's own page, so nothing of the video downloads and the
// link still works without JavaScript. On click the player replaces the still
// and starts inside the same gesture, so phones play it with sound. Nothing
// ever autoplays.
export default function VideoFacade({
  video,
  image,
  alt,
  label,
  playLabel,
  pageHref,
  badges,
}: {
  video: { src: string; type: string; width: number; height: number };
  image: { src: string; width: number; height: number };
  alt: string;
  label: string;
  playLabel: string;
  pageHref: string;
  badges: string[];
}) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  const open = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // New tab, new window, download: leave it to the browser.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    flushSync(() => setActive(true));
    ref.current?.play().catch(() => {});
    ref.current?.focus();
  };

  return (
    <div className="tv-player">
      {active ? (
        <video
          ref={ref}
          className="tv-video"
          controls
          playsInline
          preload="auto"
          poster={image.src}
          width={video.width}
          height={video.height}
          aria-label={label}
        >
          <source src={video.src} type={video.type} />
        </video>
      ) : (
        <a href={pageHref} className="tv-facade" onClick={open} aria-label={playLabel}>
          {/* A plain <img> on purpose: Google Images indexes this exact URL. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={alt}
            width={image.width}
            height={image.height}
            decoding="async"
          />
          <span className="tv-play" aria-hidden="true">
            <svg width="18" height="20" viewBox="0 0 12 14">
              <path d="M2 1.2v11.6L11 7z" fill="currentColor" />
            </svg>
          </span>
          <span className="tv-badges" aria-hidden="true">
            {badges.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </span>
        </a>
      )}
    </div>
  );
}
