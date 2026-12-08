import { fetchCustomProdPrice, fetchLicenses } from "./catalog";
import { formatPrice } from "./format";
import { PAGES, type PageSeo } from "./seo";

/**
 * Les guides « Prods sur mesure » : leur titre affiché (H1), le libellé court de leurs liens et leur date de mise en ligne.
 * Adresse, titre, description et date de modification restent dans seo.ts ; le pied de page, le llms.txt et les guides lisent cette liste.
 */
export type Guide = { seo: PageSeo; h1: string; label: string; published: string };

export const GUIDES = {
  commander: { seo: PAGES.guideCommander, h1: "Où commander une prod sur mesure pour mon rap ?", label: "Où commander sa prod", published: "2026-12-08" },
  prix: { seo: PAGES.guidePrix, h1: "Combien coûte une prod faite sur mesure par un beatmaker ?", label: "Prix d’une prod sur mesure", published: "2026-12-08" },
  trouver: { seo: PAGES.guideTrouver, h1: "Comment trouver un beatmaker français pour mon projet ?", label: "Trouver un beatmaker français", published: "2026-12-08" },
  decrire: { seo: PAGES.guideDecrire, h1: "Décris ta prod à un beatmaker et reçois le son que tu veux", label: "Décrire sa prod", published: "2026-12-08" },
} satisfies Record<string, Guide>;

export const GUIDE_LIST: Guide[] = Object.values(GUIDES);

/** Gardé 5 minutes, abandonné après 5 secondes si l'API dort (un signal neuf par appel). */
const fresh = () => ({ next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });

/** Les prix cités dans les guides viennent de l'API, comme partout sur le site ; null si elle ne répond pas (le guide le dit alors sans chiffre). */
export async function guidePrices(): Promise<{ custom: string | null; catalogue: string | null }> {
  const [licenses, custom] = await Promise.all([fetchLicenses(fresh()).catch(() => null), fetchCustomProdPrice(fresh()).catch(() => null)]);
  const basic = licenses?.find((l) => l.code === "Basic") ?? licenses?.[0] ?? null;
  return {
    custom: custom ? formatPrice(custom.priceCents, custom.currency) : null,
    catalogue: basic ? formatPrice(basic.priceCents, basic.currency) : null,
  };
}
