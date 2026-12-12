import NowPage, { metadataFor } from "@/views/NowPage";

export const metadata = metadataFor("en");

export default function Page() {
  return <NowPage locale="en" />;
}
