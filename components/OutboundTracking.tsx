"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

// Records which outside destinations people leave for (ScoutHalo, LinkedIn,
// X, email...) as Vercel Analytics custom events. One delegated listener, no
// per-link wrappers; nothing personal is sent, only the destination.
const destination = (href: string): string | null => {
  if (href.startsWith("mailto:")) return "Email";
  try {
    const url = new URL(href, window.location.href);
    if (url.origin === window.location.origin) return null;
    return url.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
};

export default function OutboundTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const to = destination(a.getAttribute("href") ?? "");
      if (to) track("Outbound click", { to, from: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
