import type { Metadata } from "next";
import Script from "next/script";
import "@/styles/globals.css";
import RootDocument from "@/components/RootDocument";
import { baseMetadata } from "@/lib/metadata";

// Root layout for the Spanish site, under /es. Mirrors app/(en)/layout.tsx.
export const metadata: Metadata = baseMetadata("es");
export { viewport } from "@/lib/viewport";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument
      locale="es"
      jsClass={
        // Enables JS-only enhancements (reveal states) with no flash when JS is off.
        <Script id="js-class" strategy="beforeInteractive">
          {`document.documentElement.className += " js"`}
        </Script>
      }
    >
      {children}
    </RootDocument>
  );
}
