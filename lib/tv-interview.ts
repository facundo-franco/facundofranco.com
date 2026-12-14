// The 2026 television interview on Hasta el Hueso (Canal 2, Uruguay): the
// facts shared by /media, its watch page (/media/tv-interview-2026), the
// structured data and the sitemap. Only measured or confirmed values.
import { formatDate, type Locale, type Localized } from "./i18n";
import { SITE } from "./site";

export const TV_PATH = "/media/tv-interview-2026";
/** The entry's anchor on /media. */
export const TV_ANCHOR = "tv-interview-2026";

export const TV = {
  program: "Hasta el Hueso",
  broadcaster: "Canal 2",
  country: { en: "Uruguay", es: "Uruguay" } as Localized,
  year: "2026",
  /** The lower third shown in the excerpt, word for word. */
  onScreenHeadline: "Disciplina y constancia, la base de todo emprendimiento",
  // The excerpt hosted on this site. Measured with ffprobe: 37.33 s, 1280×720,
  // H.264 + AAC, Spanish audio, the broadcast's graphics kept as aired.
  video: {
    src: "/videos/facundo-franco-tv-interview-2026.mp4",
    type: "video/mp4",
    width: 1280,
    height: 720,
    seconds: 37,
    isoDuration: "PT37S",
    bytes: 4060456,
  },
  // The poster and still: the frame at 0:07.75, untouched, as a JPEG.
  image: {
    src: "/images/facundo-franco-tv-interview-2026.jpg",
    width: 1280,
    height: 720,
  },
  /**
   * When the excerpt was first published here (VideoObject.uploadDate): the
   * Vercel production deployment of commit a85c778, 14 Dec 2026 00:32:18 UTC.
   */
  uploadDate: "2026-12-14T00:32:18Z",
  // The full interview, as published on YouTube in three parts. Part 1 opens
  // at 11:17, where the interview starts.
  parts: [
    { n: 1, url: "https://www.youtube.com/watch?v=ML6aNEcJ3nw&t=677s", from: "11:17" },
    { n: 2, url: "https://www.youtube.com/watch?v=J_7ONHx7zz8" },
    { n: 3, url: "https://www.youtube.com/watch?v=MZO4rdjjso8" },
  ] as { n: number; url: string; from?: string }[],
  // English subtitles on YouTube, through automatic translation (confirmed
  // by Facundo, Dec 2026). The pages say so.
  englishSubtitles: true,
} as const;

export const tvVideoUrl = () => SITE.url + TV.video.src;
export const tvImageUrl = () => SITE.url + TV.image.src;

/** "0:37" */
export const tvClock = () =>
  `${Math.floor(TV.video.seconds / 60)}:${String(TV.video.seconds % 60).padStart(2, "0")}`;

export const tvYear = (locale: Locale) => formatDate(locale, TV.year);
