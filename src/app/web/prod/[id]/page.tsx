import type { Metadata } from "next";
import { fetchBeat, fetchCatalogForPage, type Beat } from "@/lib/catalog";
import { beatSeo, pageMetadata, PAGES } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { productGraph } from "@/lib/jsonld";
import { BeatView } from "./BeatView";

/** Lue côté serveur pour l'aperçu du lien (TikTok, Instagram, messages) ; la page se recharge seule si l'API dort. */
async function load(id: string): Promise<Beat | null> {
  try {
    return await fetchBeat(id, { signal: AbortSignal.timeout(4000), cache: "no-store" });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const beat = await load(id);
  const path = `/web/prod/${id}`;
  const image = { url: absoluteUrl(`${path}/opengraph-image`), width: 1200, height: 630 };
  if (!beat) return pageMetadata({ path, title: "Prod · Beatmakerz", description: PAGES.catalogue.description, image });
  const { title, description } = beatSeo(beat);
  return pageMetadata({ path, title, description, image: { ...image, alt: `Pochette de ${beat.title}` } });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [beat, beats] = await Promise.all([load(id), fetchCatalogForPage()]);
  return (
    <>
      {beat && <JsonLd data={productGraph(beat)} />}
      <BeatView id={id} initial={beat} initialBeats={beats} />
    </>
  );
}
