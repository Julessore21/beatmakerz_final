import { cheapest, fetchCatalogForPage, fetchCustomProdPrice } from "./catalog";
import { formatPrice } from "./format";

/** Les prix Beatmakerz cités dans les guides : lus dans l'API comme partout (gardés 5 minutes), null si elle dort. */
export async function fetchGuideFacts(): Promise<{ beatPrice: string | null; customPrice: string | null }> {
  const [beats, custom] = await Promise.all([
    fetchCatalogForPage(),
    fetchCustomProdPrice({ next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) }).catch(() => null),
  ]);
  const prices = (beats ?? []).map((b) => cheapest(b)).filter((p) => p !== null);
  const currency = prices[0]?.currency ?? "EUR";
  const min = prices.length ? Math.min(...prices.map((p) => p.priceCents)) : null;
  const max = prices.length ? Math.max(...prices.map((p) => p.priceCents)) : null;
  const beatPrice = min === null ? null : min === max ? formatPrice(min, currency) : `de ${formatPrice(min, currency)} à ${formatPrice(max, currency)}`;
  return { beatPrice, customPrice: custom ? formatPrice(custom.priceCents, custom.currency) : null };
}
