import MediaPage, { metadataFor } from "@/views/MediaPage";

export const metadata = metadataFor("en");

export default function Page() {
  return <MediaPage locale="en" />;
}
