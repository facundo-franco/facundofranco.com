// CTA labels for destinations linked from more than one place, so the same
// destination always reads the same. No arrows: components/Cta.tsx adds them.
import type { Localized } from "@/lib/i18n";

const en = {
  scouthalo: "Visit ScoutHalo", // scouthalo.com
  home: "Home", // /
  about: "About me", // /about
  press: "Press kit", // /about#press
  building: "Building ScoutHalo", // /building-scouthalo
  engineering: "Engineering & Product", // /engineering
  now: "What I'm focused on now", // /now
  media: "Talks, interviews, and press", // /media
  contact: "Get in touch", // /#contact
};

export const cta: Localized<typeof en> = {
  en,
  es: {
    scouthalo: "Visitar ScoutHalo",
    home: "Inicio",
    about: "Sobre mí",
    press: "Kit de prensa",
    building: "Creando ScoutHalo",
    engineering: "Ingeniería y producto",
    now: "En qué estoy enfocado ahora",
    media: "Charlas, entrevistas y prensa",
    contact: "Contáctame",
  },
};
