import HomePage, { metadataFor } from "@/views/HomePage";

export const metadata = metadataFor("es");

export default function Page() {
  return <HomePage locale="es" />;
}
