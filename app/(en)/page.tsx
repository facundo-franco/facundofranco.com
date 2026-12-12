import HomePage, { metadataFor } from "@/views/HomePage";

export const metadata = metadataFor("en");

export default function Page() {
  return <HomePage locale="en" />;
}
