import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ShowcaseSection from "@/components/ShowcaseSection";
import JourneySection from "@/components/JourneySection";
import NowSection from "@/components/NowSection";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { homeGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { SITE_L } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export const metadataFor = (locale: Locale): Metadata =>
  pageMetadata({
    locale,
    title: SITE_L[locale].title,
    description: SITE_L[locale].description,
    path: "/",
    ogType: "profile",
  });

// Hero, then 01 What I'm building · 02 The journey · 03 Now · 04 Get in touch
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <main id="main">
      <JsonLd data={homeGraph(locale)} />
      <Hero locale={locale} />
      <ShowcaseSection locale={locale} />
      <JourneySection locale={locale} />
      <NowSection locale={locale} />
      <ContactSection locale={locale} />
    </main>
  );
}
