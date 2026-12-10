import { cheapest, fetchCatalogForPage, fetchCustomProdPrice } from "./catalog";
import { formatPrice } from "./format";

/** Les prix Beatmakerz cités dans les guides : lus dans l'API comme partout (gardés 5 minutes), null si elle dort. */
export async function fetchGuideFacts(): Promise<{ beatPrice: string | null; beatCents: number | null; currency: string; customPrice: string | null }> {
  const [beats, custom] = await Promise.all([
    fetchCatalogForPage(),
    fetchCustomProdPrice({ next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) }).catch(() => null),
  ]);
  const prices = (beats ?? []).map((b) => cheapest(b)).filter((p) => p !== null);
  const currency = prices[0]?.currency ?? "EUR";
  const min = prices.length ? Math.min(...prices.map((p) => p.priceCents)) : null;
  const max = prices.length ? Math.max(...prices.map((p) => p.priceCents)) : null;
  const beatPrice = min === null ? null : min === max ? formatPrice(min, currency) : `de ${formatPrice(min, currency)} à ${formatPrice(max, currency)}`;
  // beatCents : le prix le plus bas du catalogue, pour les calculs des guides.
  return { beatPrice, beatCents: min, currency, customPrice: custom ? formatPrice(custom.priceCents, custom.currency) : null };
}

/** Les prods d'un style citées dans son guide (les premières du catalogue), et l'adresse du catalogue filtré sur ce genre. */
export async function fetchStyleFacts(style: RegExp, max = 5): Promise<{ href: string; rows: { name: string; href: string; cells: string[] }[] }> {
  const beats = ((await fetchCatalogForPage()) ?? []).filter((b) => b.genres.some((g) => style.test(g)));
  const genre = beats[0]?.genres.find((g) => style.test(g));
  const rows = beats.slice(0, max).map((b) => {
    const price = cheapest(b);
    return { name: b.title, href: `/web/prod/${b.id}`, cells: [b.genres.join(", "), b.bpm ? `${b.bpm} BPM` : "—", (price && formatPrice(price.priceCents, price.currency)) ?? "—"] };
  });
  return { href: genre ? `/web/catalogue?genre=${encodeURIComponent(genre)}` : "/web/catalogue", rows };
}
