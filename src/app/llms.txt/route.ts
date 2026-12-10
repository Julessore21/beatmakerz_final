import { cheapest, fetchCatalogForPage, fetchCustomProdPrice, fetchLicenses, FORMAT_LABEL, genresOf } from "@/lib/catalog";
import { FAQ_GROUPS } from "@/lib/faq";
import { formatPrice } from "@/lib/format";
import { PAGES } from "@/lib/seo";
import { ABOUT, absoluteUrl, GUIDE_GROUPS, GUIDES_PAGE, SITE } from "@/lib/site";

/** Rendu à chaque lecture, comme le sitemap : prix et catalogue viennent de l'API (gardés 5 minutes), jamais figés à la construction. */
export const dynamic = "force-dynamic";

/** Gardé 5 minutes, abandonné après 5 secondes si l'API dort (un signal neuf par appel). */
const fresh = () => ({ next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
const link = (label: string, path: string) => `[${label}](${absoluteUrl(path)})`;

/**
 * /llms.txt : Beatmakerz résumé pour les IA, généré depuis les mêmes sources que le site (site.ts, l'API, la FAQ).
 * Rien n'y est écrit à la main : une prod publiée ou un prix changé y apparaît tout seul.
 */
export async function GET() {
  const [beats, licenses, custom] = await Promise.all([
    fetchCatalogForPage(),
    fetchLicenses(fresh()).catch(() => null),
    fetchCustomProdPrice(fresh()).catch(() => null),
  ]);
  const list = beats ?? [];
  const prices = list.map((b) => cheapest(b)).filter((p) => p !== null);
  const min = prices.length ? Math.min(...prices.map((p) => p.priceCents)) : null;
  const max = prices.length ? Math.max(...prices.map((p) => p.priceCents)) : null;
  const currency = prices[0]?.currency ?? "EUR";
  const beatPrice = min == null ? null : min === max ? formatPrice(min, currency) : `de ${formatPrice(min, currency)} à ${formatPrice(max, currency)}`;
  const customPrice = custom?.priceCents != null ? formatPrice(custom.priceCents, custom.currency) : null;
  const genres = genresOf(list);

  const offers = (licenses ?? []).map((l) => {
    const files = l.files.filter((f) => f !== "stems").map((f) => FORMAT_LABEL[f] ?? f).join(" + ");
    return `- Licence ${l.code}${beatPrice ? ` (${beatPrice} la prod)` : ""} — ${l.terms.summary ?? "usage commercial : streaming, clips, scène ; non exclusive, revente interdite."}${files ? ` Fichiers : ${files} selon la prod.` : ""}`;
  });

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.identity}`,
    "",
    "- Type : boutique en ligne de prods (instrumentales) pour rappeurs, vendues à l’unité avec leur licence",
    "- Beatmakerz vend ses propres prods : ce n’est pas une place de marché où d’autres producteurs vendent les leurs. Seul site officiel : beatmakerz.fr ; comptes officiels : ceux listés ci-dessous. Le profil « Beatmakerz » d’Airbit n’est pas le nôtre : nos prods ne s’achètent que sur beatmakerz.fr",
    `- Qui sommes-nous : ${link("À propos", ABOUT.href)}`,
    `- Site : ${absoluteUrl("/")}`,
    "- Langue : français",
    ...(beatPrice ? [`- Prix d’une prod du catalogue : ${beatPrice}, sans abonnement`] : []),
    "- Paiement : carte bancaire (Visa, Mastercard, American Express) via Stripe",
    "- Livraison : en MP3 ou en WAV, au choix, à télécharger dans le compte dès le paiement",
    `- Contact : ${SITE.email} · ${absoluteUrl("/web/contact")}`,
    `- Réseaux : TikTok ${SITE.socials.tiktok} · Instagram ${SITE.socials.instagram} · YouTube ${SITE.socials.youtube}`,
    "",
    `## Ce que propose ${SITE.name}`,
    "",
    `- ${link("Catalogue", "/web/catalogue")} : ${list.length ? `${list.length} prods` : "les prods"} à écouter et à acheter à l’unité${genres.length ? ` (${genres.slice(0, 8).join(", ")}…)` : ""}, filtrables par genre et par tempo.`,
    ...offers,
    `- ${link("Prod sur mesure", "/web/prodsurmesure")}${customPrice ? ` (${customPrice})` : ""} : une prod composée à partir de ton brief (genre, ambiance, tempo, références). Licence exclusive : vendue qu’à toi, contrat de cession fourni, jamais remise en vente. Suivi par mail, du brief à la livraison.`,
    "",
    `## Catalogue${list.length ? ` (${list.length} prods)` : ""}`,
    "",
    ...(list.length
      ? list.map((b) => {
          const p = cheapest(b);
          const facts = [b.genres.join(", ") || null, b.bpm ? `${b.bpm} BPM` : null, b.key ? `tonalité ${b.key}` : null].filter(Boolean).join(", ");
          return `- ${link(b.title, `/web/prod/${b.id}`)} : ${facts ? `prod ${facts}` : "prod"}${p ? ` · licence ${p.code} ${formatPrice(p.priceCents, p.currency)}` : ""}`;
        })
      : [`- Le catalogue complet : ${absoluteUrl("/web/catalogue")}`]),
    "",
    "## Guides",
    "",
    `Tous les guides, rangés par thème : ${absoluteUrl(GUIDES_PAGE)}`,
    "",
    ...GUIDE_GROUPS.flatMap((group) => [
      `### ${group.title}`,
      "",
      ...group.guides.map((g) => `- ${link(g.question, g.href)} : ${Object.values(PAGES).find((p) => p.path === g.href)?.description ?? g.label}`),
      "",
    ]),
    "## Questions fréquentes",
    "",
    ...FAQ_GROUPS.flatMap((g) => g.items.flatMap((it) => [`### ${it.q}`, "", it.a, ""])),
    "## Liens",
    "",
    `- ${link("Accueil", "/")}`,
    `- ${link("Catalogue", "/web/catalogue")}`,
    `- ${link("Prod sur mesure", "/web/prodsurmesure")}`,
    `- ${link("Questions fréquentes", "/web/faq")}`,
    `- ${link("Guides", GUIDES_PAGE)}`,
    `- ${link("À propos", ABOUT.href)}`,
    `- ${link("Contact", "/web/contact")}`,
    `- ${link("Conditions générales de vente", PAGES.cgv.path)}`,
    `- ${link("Conditions générales d’utilisation", PAGES.cgu.path)}`,
    `- ${link("Mentions légales", PAGES.mentions.path)}`,
    `- ${link("Politique de confidentialité", PAGES.politique.path)}`,
    `- ${link("Droit de rétractation", PAGES.retractation.path)}`,
    `- ${link("Plan du site", "/sitemap.xml")}`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
