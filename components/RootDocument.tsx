import { Inter, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import OutboundTracking from "@/components/OutboundTracking";
import LanguageSuggestion from "@/components/LanguageSuggestion";
import { HTML_LANG, type Locale } from "@/lib/i18n";
import { common } from "@/i18n/common";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// The <html> document shared by both root layouts, app/(en)/layout.tsx and
// app/es/layout.tsx. Only the language differs.
export default function RootDocument({
  locale,
  jsClass,
  children,
}: {
  locale: Locale;
  /** The layout's beforeInteractive script (Next allows it only in layout files). */
  jsClass: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={HTML_LANG[locale]}
      className={`${inter.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {jsClass}

        <a href="#main" className="skip-link">
          {common[locale].skipLink}
        </a>
        <ScrollProgress />
        <Header locale={locale} />
        {children}
        <Footer locale={locale} />
        {locale === "en" ? <LanguageSuggestion /> : null}
        <Analytics />
        <OutboundTracking />
        <SpeedInsights />
      </body>
    </html>
  );
}
