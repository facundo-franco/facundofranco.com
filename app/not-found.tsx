import Script from "next/script";
import "@/styles/globals.css";
import RootDocument from "@/components/RootDocument";
import NotFoundPage, { notFoundMetadata } from "@/views/NotFoundPage";

// Any URL that matches no page. English; missing /es/… URLs are sent by
// middleware.ts to app/es/404, which renders app/es/not-found.tsx instead.
export const metadata = notFoundMetadata("en");

export default function NotFound() {
  return (
    <RootDocument
      locale="en"
      jsClass={
        <Script id="js-class" strategy="beforeInteractive">
          {`document.documentElement.className += " js"`}
        </Script>
      }
    >
      <NotFoundPage locale="en" />
    </RootDocument>
  );
}
