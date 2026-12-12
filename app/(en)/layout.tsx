import type { Metadata } from "next";
import Script from "next/script";
import "@/styles/globals.css";
import RootDocument from "@/components/RootDocument";
import { baseMetadata } from "@/lib/metadata";

// Root layout for the English site, served at the root (/about). The route
// group "(en)" doesn't appear in URLs. The Spanish twin is app/es/layout.tsx.
export const metadata: Metadata = baseMetadata("en");
export { viewport } from "@/lib/viewport";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument
      locale="en"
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
