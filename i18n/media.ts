// /media copy, English and Spanish. The appearances themselves are in
// lib/media.ts; here are the page's own words and the speaking topics.
import type { Localized } from "@/lib/i18n";

const en = {
  meta: {
    title: "Talks, Interviews & Press | Facundo Franco",
    description:
      "Talks, interviews, and press featuring Facundo Franco, founder and CEO of ScoutHalo: a TV interview on Canal 2, Uruguay, and a DataCamp webinar on building ScoutHalo with AI agents. Topics and how to reach him.",
  },
  eyebrow: "Media & appearances",
  title: "Media.",
  intro: "Talks, TV, interviews, and press.",
  card: { date: "Date", location: "Location", viewPost: "View the post" },
  topicsEyebrow: "Topics",
  topicsTitle: "What I talk about.",
  // Each grounded in what the site already tells. `link` is an English path.
  topics: [
    {
      title: "Building with AI coding agents",
      text: "How a self-taught builder, trained through Udemy and about 20 hands-on projects, took ScoutHalo from concept to a functioning product in about five months, coordinating up to five parallel AI coding agents, occasionally seven.",
      link: { href: "/engineering", label: "How ScoutHalo is built" },
    },
    {
      title: "AI search for the physical world",
      text: "Why maps and reviews can't tell you whether a place fits what you need, and how ScoutHalo uses AI to find real places and explain the fit.",
    },
    {
      title: "Founding from Uruguay",
      text: "An unconventional path from e-commerce operations to a Delaware company, built from one small room in Uruguay.",
    },
  ] as { title: string; text: string; link?: { href: string; label: string } }[],
  invite: "For interviews, podcasts, and talks:",
  bio: "Bio and photos →",
};

export type MediaCopy = typeof en;

const es: MediaCopy = {
  meta: {
    title: "Charlas, entrevistas y prensa | Facundo Franco",
    description:
      "Charlas, entrevistas y prensa con Facundo Franco, fundador y CEO de ScoutHalo: una entrevista en Canal 2 de Uruguay y un webinar de DataCamp sobre cómo construyó ScoutHalo con agentes de IA. Temas y cómo contactarlo.",
  },
  eyebrow: "Medios y apariciones",
  title: "Medios.",
  intro: "Charlas, televisión, entrevistas y prensa.",
  card: { date: "Fecha", location: "Lugar", viewPost: "Ver la publicación" },
  topicsEyebrow: "Temas",
  topicsTitle: "De qué hablo.",
  topics: [
    {
      title: "Construir con agentes de programación con IA",
      text: "Cómo un desarrollador autodidacta, formado con Udemy y unos 20 proyectos prácticos, llevó ScoutHalo del concepto a un producto funcional en unos cinco meses, coordinando hasta cinco agentes de programación con IA en paralelo, y en ocasiones siete.",
      link: { href: "/engineering", label: "Cómo se construye ScoutHalo" },
    },
    {
      title: "Búsqueda con IA para el mundo físico",
      text: "Por qué los mapas y las reseñas no pueden decirte si un lugar encaja con lo que necesitas, y cómo ScoutHalo usa IA para encontrar lugares reales y explicar por qué encajan.",
    },
    {
      title: "Emprender desde Uruguay",
      text: "Un camino poco convencional, de las operaciones de e-commerce a una empresa en Delaware, construida desde una pequeña habitación en Uruguay.",
    },
  ],
  invite: "Para entrevistas, podcasts y charlas:",
  bio: "Biografía y fotos →",
};

export const media: Localized<MediaCopy> = { en, es };
