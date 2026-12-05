import type { Metadata } from "next";
import { cheapest, fetchBeat, type Beat } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { BeatView } from "./BeatView";

/** Lue côté serveur pour l'aperçu du lien (TikTok, Instagram, messages) ; la page se recharge seule si l'API dort. */
async function load(id: string): Promise<Beat | null> {
  try {
    return await fetchBeat(id, { signal: AbortSignal.timeout(4000), cache: "no-store" });
  } catch {
    return null;
  }
}

/** La description de partage : les vraies données de la prod, et son vrai prix d'appel s'il existe. */
function describe(beat: Beat): string {
  const meta = [beat.genres[0], beat.bpm ? `${beat.bpm} BPM` : null, beat.key].filter(Boolean).join(" · ");
  const from = cheapest({ prices: beat.prices.filter((p) => p.priceCents > 0) });
  const price = from ? formatPrice(from.priceCents, from.currency) : null;
  return `${beat.title}${meta ? ` (${meta})` : ""} : écoute l’extrait et prends ta licence${price ? ` dès ${price}` : ""} sur Beatmakerz.`;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const beat = await load(id);
  const url = `/web/prod/${id}`;
  if (!beat) return { title: "Prod", alternates: { canonical: url } };
  const description = describe(beat);
  const title = `${beat.title} · Beatmakerz`;
  return {
    title: beat.title,
    description,
    alternates: { canonical: url },
    // L'image de partage vient de ./opengraph-image.tsx (pochette de style, titre, BPM, tonalité).
    openGraph: { title, description, type: "music.song", url, siteName: "Beatmakerz", locale: "fr_FR" },
    twitter: { card: "summary_large_image", title, description, images: [`${url}/opengraph-image`] },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const beat = await load(id);
  return <BeatView id={id} initial={beat} />;
}
