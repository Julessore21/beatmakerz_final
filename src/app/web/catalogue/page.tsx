import { Suspense } from "react";
import { fetchCatalogForPage } from "@/lib/catalog";
import { catalogueGraph } from "@/lib/jsonld";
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
      <Suspense>
        <Catalogue initialBeats={beats} />
      </Suspense>
    </>
  );
}
