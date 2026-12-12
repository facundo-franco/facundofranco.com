import NotFoundPage, { notFoundMetadata } from "@/views/NotFoundPage";

// The Spanish not-found page. middleware.ts serves it, with a 404 status,
// for /es/… URLs that match no page. (English uses app/not-found.tsx.)
export const metadata = notFoundMetadata("es");

export default function SpanishNotFound() {
  return <NotFoundPage locale="es" />;
}
