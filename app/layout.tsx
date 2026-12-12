// Pass-through root layout. The documents themselves (<html lang>, header,
// footer) are rendered by each language's layout, app/(en)/layout.tsx and
// app/es/layout.tsx. Next needs a top-level layout for app/not-found.tsx,
// the 404 for URLs that match no page.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
