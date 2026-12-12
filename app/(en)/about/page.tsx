import AboutPage, { metadataFor } from "@/views/AboutPage";

export const metadata = metadataFor("en");

export default function Page() {
  return <AboutPage locale="en" />;
}
