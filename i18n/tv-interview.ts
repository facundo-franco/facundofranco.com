// The TV interview's words, English and Spanish: the watch page
// (/media/tv-interview-2026), its card on /media, and its structured data.
// The facts (dates, links, sizes) are in lib/tv-interview.ts.
import type { Localized } from "@/lib/i18n";

const en = {
  meta: {
    title: "Facundo Franco: Television Interview on AI and Entrepreneurship",
    description:
      "A short excerpt from Facundo Franco's 2026 interview on Hasta el Hueso (Canal 2, Uruguay), on artificial intelligence, entrepreneurship, discipline and the journey behind ScoutHalo. In Spanish, with links to the full interview.",
  },
  breadcrumb: { media: "Media", here: "TV interview" },
  eyebrow: "Television · Canal 2, Uruguay",
  title: "Television interview on AI and entrepreneurship.",
  intro:
    "I was interviewed on Hasta el Hueso, on Canal 2 in Uruguay, about artificial intelligence, entrepreneurship, discipline, and the journey behind ScoutHalo.",
  excerptBadge: "Excerpt",
  spanishAudio: "Spanish audio",
  // The video's name and description: the page's player, schema and sitemap.
  videoName: "Facundo Franco on Hasta el Hueso (Canal 2, Uruguay): interview excerpt",
  videoDescription:
    "A 37-second excerpt from Facundo Franco's 2026 television interview on Hasta el Hueso, Canal 2, Uruguay. The founder of ScoutHalo speaks under the program's headline “Disciplina y constancia, la base de todo emprendimiento” (discipline and consistency, the foundation of every venture). In Spanish.",
  videoLabel: "Interview excerpt: Facundo Franco on Hasta el Hueso, Canal 2, Uruguay, 2026. Spanish audio.",
  caption:
    "A short excerpt, not the full interview. Hasta el Hueso, Canal 2, Uruguay, 2026.",
  imageAlt:
    "Facundo Franco, founder of ScoutHalo, seated on the studio couch during his 2026 television interview on Hasta el Hueso, Canal 2, Uruguay, with the program's on-screen caption.",
  imageCaption: "On Hasta el Hueso, Canal 2, Uruguay, 2026.",
  facts: {
    program: "Program",
    broadcaster: "Broadcaster",
    year: "Year",
    language: "Language",
    languageValue: "Spanish",
    length: "Excerpt",
  },
  aboutTitle: "About the interview.",
  about: [
    "We talked about artificial intelligence, entrepreneurship, the discipline it takes to build a company, and the journey behind ScoutHalo, the AI-powered discovery platform for real-world places I founded.",
    "The excerpt comes from the part on discipline, which the program summed up on screen as “Disciplina y constancia, la base de todo emprendimiento”: discipline and consistency, the foundation of every venture.",
  ],
  fullTitle: "Watch the full interview.",
  fullIntro: "The full interview is on YouTube, in three parts.",
  part: "Part",
  from: "from",
  onYouTube: "YouTube",
  languageNote: "The interview is in Spanish.",
  subtitlesNote: "English subtitles are available on YouTube through automatic translation.",
  related: "Related",
  relatedLinks: [
    { href: "/building-scouthalo", label: "Building ScoutHalo" },
    { href: "/engineering", label: "Engineering & Product" },
    { href: "/about", label: "About Facundo Franco" },
  ],
  allMedia: "All talks, interviews, and press",
  // The card on /media.
  card: {
    format: "TV interview · Excerpt",
    title: "On Hasta el Hueso: AI, entrepreneurship, and discipline.",
    summary:
      "A television interview on Uruguay's Canal 2 about artificial intelligence, entrepreneurship, discipline, and the journey behind ScoutHalo. Here is a short excerpt; the full interview is on YouTube.",
    watchPage: "Open the video page",
    play: "Play the excerpt",
  },
};

export type TvInterviewCopy = typeof en;

const es: TvInterviewCopy = {
  meta: {
    title: "Facundo Franco: entrevista en televisión sobre IA y emprendimiento",
    description:
      "Un breve fragmento de la entrevista a Facundo Franco en Hasta el Hueso (Canal 2, Uruguay, 2026), sobre inteligencia artificial, emprendimiento, disciplina y el camino detrás de ScoutHalo. Con enlaces a la entrevista completa.",
  },
  breadcrumb: { media: "Medios", here: "Entrevista en TV" },
  eyebrow: "Televisión · Canal 2, Uruguay",
  title: "Entrevista en televisión sobre IA y emprendimiento.",
  intro:
    "Me entrevistaron en Hasta el Hueso, en Canal 2 de Uruguay, sobre inteligencia artificial, emprendimiento, disciplina y el camino detrás de ScoutHalo.",
  excerptBadge: "Fragmento",
  spanishAudio: "Audio en español",
  videoName: "Facundo Franco en Hasta el Hueso (Canal 2, Uruguay): fragmento de la entrevista",
  videoDescription:
    "Un fragmento de 37 segundos de la entrevista a Facundo Franco en Hasta el Hueso, Canal 2, Uruguay, en 2026. El fundador de ScoutHalo habla bajo el zócalo “Disciplina y constancia, la base de todo emprendimiento”.",
  videoLabel: "Fragmento de la entrevista: Facundo Franco en Hasta el Hueso, Canal 2, Uruguay, 2026. Audio en español.",
  caption:
    "Un breve fragmento, no la entrevista completa. Hasta el Hueso, Canal 2, Uruguay, 2026.",
  imageAlt:
    "Facundo Franco, fundador de ScoutHalo, sentado en el sillón del estudio durante su entrevista en televisión de 2026 en Hasta el Hueso, Canal 2, Uruguay, con el zócalo del programa.",
  imageCaption: "En Hasta el Hueso, Canal 2, Uruguay, 2026.",
  facts: {
    program: "Programa",
    broadcaster: "Canal",
    year: "Año",
    language: "Idioma",
    languageValue: "Español",
    length: "Fragmento",
  },
  aboutTitle: "Sobre la entrevista.",
  about: [
    "Hablamos de inteligencia artificial, de emprender, de la disciplina que hace falta para construir una empresa y del camino detrás de ScoutHalo, la plataforma impulsada por IA para descubrir lugares reales que fundé.",
    "El fragmento es de la parte sobre disciplina, que el programa resumió en pantalla como “Disciplina y constancia, la base de todo emprendimiento”.",
  ],
  fullTitle: "Ver la entrevista completa.",
  fullIntro: "La entrevista completa está en YouTube, en tres partes.",
  part: "Parte",
  from: "desde",
  onYouTube: "YouTube",
  languageNote: "La entrevista es en español.",
  subtitlesNote: "En YouTube hay subtítulos en inglés mediante la traducción automática.",
  related: "Relacionado",
  relatedLinks: [
    { href: "/building-scouthalo", label: "Creando ScoutHalo" },
    { href: "/engineering", label: "Ingeniería y producto" },
    { href: "/about", label: "Sobre Facundo Franco" },
  ],
  allMedia: "Todas las charlas, entrevistas y prensa",
  card: {
    format: "Entrevista en TV · Fragmento",
    title: "En Hasta el Hueso: IA, emprendimiento y disciplina.",
    summary:
      "Una entrevista en Canal 2 de Uruguay sobre inteligencia artificial, emprendimiento, disciplina y el camino detrás de ScoutHalo. Aquí hay un breve fragmento; la entrevista completa está en YouTube.",
    watchPage: "Abrir la página del video",
    play: "Reproducir el fragmento",
  },
};

export const tvInterview: Localized<TvInterviewCopy> = { en, es };
