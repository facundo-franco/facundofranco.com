// Copy shared across pages: header, footer, 404, language switcher, and
// small labels used by shared components. English and Spanish side by side; `es` must have every key `en` has.
import type { Localized } from "@/lib/i18n";

const en = {
  skipLink: "Skip to content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNav: "Main navigation",
  language: "Language",
  footer: {
    founderOf: "Founder & CEO of",
    navigate: "Navigate",
    site: "Site",
    connect: "Connect",
    media: "Media",
    email: "Email",
    builtFrom: "Built from Uruguay.",
    privacy: "Privacy",
  },
  lastUpdated: "Last updated",
  video: { play: "Play video", pause: "Pause video" },
  carousel: { previous: "Previous screenshot", next: "Next screenshot", of: "of" },
  notFound: {
    title: "Page not found",
    eyebrow: "404 · Not found",
    heading: "Nothing here.",
    text: "This page doesn't exist, or it has moved. One of these should get you back on track.",
    nav: "Main pages",
    home: "Home",
  },
};

export type CommonCopy = typeof en;

const es: CommonCopy = {
  skipLink: "Ir al contenido",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  mainNav: "Navegación principal",
  language: "Idioma",
  footer: {
    founderOf: "Fundador y CEO de",
    navigate: "Navegar",
    site: "Sitio",
    connect: "Contacto",
    media: "Medios",
    email: "Email",
    builtFrom: "Hecho desde Uruguay.",
    privacy: "Privacidad",
  },
  lastUpdated: "Última actualización",
  video: { play: "Reproducir video", pause: "Pausar video" },
  carousel: { previous: "Captura anterior", next: "Captura siguiente", of: "de" },
  notFound: {
    title: "Página no encontrada",
    eyebrow: "404 · No encontrada",
    heading: "No hay nada aquí.",
    text: "Esta página no existe o se movió. Alguna de estas debería ayudarte a retomar el camino.",
    nav: "Páginas principales",
    home: "Inicio",
  },
};

export const common: Localized<CommonCopy> = { en, es };
