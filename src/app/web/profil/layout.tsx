/**
 * Layout pour la page profil
 * Force le rendu dynamique pour éviter l'erreur useSearchParams
 */
import type { Metadata } from "next";
import { pageMetadata, PAGES } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGES.profil);

export const dynamic = 'force-dynamic';

export default function ProfilLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
