"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { SITE } from "@/lib/site";

export default function Portrait({
  priority = false,
  delay = 120,
  alt,
}: {
  priority?: boolean;
  delay?: number;
  alt: string;
}) {
  const figureRef = useRef<HTMLElement>(null);

  // Entrance is CSS (reveal-load); this effect only adds the subtle parallax.
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const img = figure.querySelector("img");
    if (!img) return;

    let raf: number | null = null;
    const update = () => {
      const rect = figure.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
      const shift = Math.max(-1, Math.min(1, offset)) * -16;
      img.style.transform = `translate3d(0,${shift.toFixed(2)}px,0) scale(1.06)`;
      raf = null;
    };
    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <figure
      ref={figureRef}
      className="portrait-card reveal-load"
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      <div className="portrait-frame">
        <Image
          src={SITE.ogImage}
          alt={alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          // Square source in a 4:5 cover frame (plus a 1.06 parallax scale):
          // the variant must match the frame's height, not its width.
          sizes="(max-width: 720px) 370px, 390px"
          quality={90}
        />
      </div>
    </figure>
  );
}
