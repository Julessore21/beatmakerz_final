import type { Metadata } from "next";
import { contactGraph } from "@/lib/jsonld";
import { pageMetadata, PAGES } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata(PAGES.contact);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={contactGraph()} />
      {children}
    </>
  );
}

