import { Suspense } from "react";
import { fetchCatalogForPage } from "@/lib/catalog";
import { catalogueGraph } from "@/lib/jsonld";
import { GUIDES_ACHAT, GUIDES_STYLES } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { Catalogue } from "./Catalogue";

/**
 * Rendu à la demande : les filtres de l'adresse (?genre=, ?q=…) sont lus dès le serveur, et toute la liste
 * des prods part dans le HTML (lue par les moteurs et les IA). Le catalogue lui-même est gardé 5 minutes.
 */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await searchParams;
  const beats = await fetchCatalogForPage();
  return (
    <>
      {beats && beats.length > 0 && <JsonLd data={catalogueGraph(beats)} />}
      {/* Le bloc borne la barre de filtres collante : elle ne suit pas jusque sur les guides. */}
      <div>
        <Suspense>
          <Catalogue initialBeats={beats} />
        </Suspense>
      </div>
      <GuideLinks title="Avant d’acheter" guides={GUIDES_ACHAT} all className="container-site mt-20 sm:mt-32" />
      <GuideLinks title="Premier son et styles" guides={GUIDES_STYLES} className="container-site mt-16 sm:mt-24" />
    </>
  );
}
