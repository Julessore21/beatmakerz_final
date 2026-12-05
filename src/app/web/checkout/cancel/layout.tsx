import type { Metadata } from "next";
import { pageMetadata, PAGES } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGES.cancel);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
