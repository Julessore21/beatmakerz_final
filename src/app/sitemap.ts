import type { MetadataRoute } from "next";
import { fetchCatalogForPage } from "@/lib/catalog";
import { PAGES } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

/**
 * Rendu à chaque lecture (les robots le lisent rarement) : sur Cloudflare (OpenNext sans cache incrémental),
 * une version figée à la construction oublierait les prods publiées ensuite. Le catalogue lu reste gardé 5 minutes.
 */
export const dynamic = "force-dynamic";

const day = (iso: string) => iso.slice(0, 10);
const latest = (dates: (string | null | undefined)[]) => dates.filter((d): d is string => Boolean(d)).sort().at(-1);

/**
 * Le sitemap honnête : seulement les pages indexables (pas de panier, compte ni paiement), chacune avec
 * la date de sa dernière vraie modification ; chaque prod publiée avec sa date de mise à jour dans l'API.
 * L'accueil et le catalogue prennent la date la plus récente entre leur contenu et leurs prods.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const beats = (await fetchCatalogForPage()) ?? [];
  const newestBeat = latest(beats.map((b) => b.updatedAt ?? b.createdAt));
  const pages = Object.values(PAGES)
    .filter((p) => p.index)
    .map((p) => {
      const withBeats = p.path === "/" || p.path === "/web/catalogue";
      return { url: absoluteUrl(p.path), lastModified: day((withBeats && latest([p.updated, newestBeat])) || p.updated) };
    });
  const prods = beats.map((b) => {
    const updated = b.updatedAt ?? b.createdAt;
    return { url: absoluteUrl(`/web/prod/${b.id}`), ...(updated ? { lastModified: updated } : {}) };
  });
  return [...pages, ...prods];
}
