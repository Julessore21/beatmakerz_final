/**
 * L'adresse officielle du site, seule à faire foi : canonicals, Open Graph, robots, sitemap, JSON-LD, llms.txt.
 * Audit du 05/12/2026 : beatmakerz.fr et http:// redirigent (308) vers https://www.beatmakerz.fr.
 * Volontairement sans variable d'environnement : une ancienne valeur (sans www) ne doit plus pouvoir revenir.
 */
export const SITE_URL = "https://www.beatmakerz.fr";

/** Une adresse du site en absolu : « /web/faq » → « https://www.beatmakerz.fr/web/faq ». L'accueil garde sa barre finale. */
export const absoluteUrl = (path = "/") => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

/** Ce que le site dit de Beatmakerz : une seule source pour l'en-tête, le pied de page et les pages. */
export const SITE = {
  name: "Beatmakerz",
  email: "beatmakerz.contact@gmail.com",
  socials: {
    tiktok: "https://www.tiktok.com/@beatmakerz.pro",
    instagram: "https://www.instagram.com/beatmakerz_pro/",
    youtube: "https://www.youtube.com/@BEATMAKERZ-PRO",
  },
  tiktokFollowers: "40 000",
  /** La phrase d'identité, la même partout (accueil, JSON-LD, llms.txt). */
  identity: "Des prods pour rappeurs, prêtes à poser : trap, drill, cloud, lofi. Écoute, achète la licence, télécharge tes fichiers tout de suite.",
  /** Les façons dont on tape la marque (pseudos des réseaux, domaine) : pour les moteurs et les IA. */
  alternateNames: ["BEATMAKERZ", "Beatmakerz Pro", "beatmakerz.pro", "beatmakerz.fr"],
  /** Le nom du site dans Google : la variante préférée, puis le domaine en dernier. */
  siteAlternateNames: ["Beatmakerz Prods", "beatmakerz.fr"],
} as const;

export const NAV = [
  { href: "/web/catalogue", label: "Catalogue" },
  { href: "/web/prodsurmesure", label: "Sur mesure" },
  { href: "/#licence", label: "Licence" },
  { href: "/web/faq", label: "FAQ" },
] as const;

/** La page À propos : qui est Beatmakerz, en faits (pied de page, llms.txt). */
export const ABOUT = { href: "/web/a-propos", label: "À propos" } as const;

export const LEGAL = [
  { href: "/web/cgv", label: "Conditions de vente" },
  { href: "/web/cgu", label: "Conditions d’utilisation" },
  { href: "/web/mentions", label: "Mentions légales" },
  { href: "/web/politique", label: "Confidentialité" },
  { href: "/web/retractation", label: "Rétractation" },
] as const;

/** Les guides de la prod sur mesure, aussi liés depuis sa page. */
export const GUIDES_SUR_MESURE = [
  { href: "/web/guides/commander-prod-sur-mesure", label: "Commander une prod", question: "Où commander une prod sur mesure pour mon rap ?" },
  { href: "/web/guides/prix-prod-sur-mesure", label: "Prix d’une prod sur mesure", question: "Combien coûte une prod faite sur mesure par un beatmaker ?" },
  { href: "/web/guides/trouver-beatmaker-francais", label: "Trouver un beatmaker", question: "Comment trouver un beatmaker français pour mon projet ?" },
  { href: "/web/guides/decrire-sa-prod", label: "Décrire sa prod", question: "Décris ta prod à un beatmaker et reçois le son que tu veux" },
] as const;

/** Les guides sur les licences et les prix, aussi liés depuis la FAQ. */
export const GUIDES_LICENCE = [
  { href: "/web/guides/licence-exclusive-ou-non", label: "Exclusive ou non", question: "Licence exclusive ou non exclusive pour une prod : quelle différence ?" },
  { href: "/web/guides/prix-licence-prod", label: "Prix d’une licence", question: "Combien coûte une licence de prod de rap ?" },
  { href: "/web/guides/sortir-instru-spotify", label: "Sortir sur Spotify", question: "Acheter une instru et avoir le droit de la sortir sur Spotify" },
  { href: "/web/guides/prod-royalty-free", label: "Prod royalty free", question: "C’est quoi une prod royalty free ?" },
  { href: "/web/guides/abonnement-ou-unite", label: "Abonnement ou unité", question: "Abonnement ou prods à l’unité : fais le bon calcul" },
] as const;

/** Les guides pour acheter une prod, aussi liés depuis le catalogue. */
export const GUIDES_ACHAT = [
  { href: "/web/guides/acheter-prod-rap-france", label: "Acheter une prod", question: "Où acheter une prod de rap en France ?" },
  { href: "/web/guides/alternative-francaise-beatstars", label: "Alternative à BeatStars", question: "Une alternative française à BeatStars pour acheter des prods ?" },
  { href: "/web/guides/type-beats-francais", label: "Type beats français", question: "Où trouver des type beats français de qualité ?" },
  { href: "/web/guides/meilleur-site-instrus-rap", label: "Meilleur site d’instrus", question: "Quel est le meilleur site pour acheter des instrus de rap ?" },
  { href: "/web/guides/beatmakerz-ou-beatstars", label: "Beatmakerz ou BeatStars", question: "Beatmakerz ou BeatStars : lequel choisir ?" },
  { href: "/web/guides/alternative-airbit", label: "Alternative à Airbit", question: "Une alternative à Airbit pour acheter des beats ?" },
  { href: "/web/guides/telecharger-beat-apres-paiement", label: "Livré dès le paiement", question: "Quel site de beats livre les fichiers dès le paiement ?" },
] as const;

/** Les guides du premier son et des styles, aussi liés depuis le catalogue. */
export const GUIDES_STYLES = [
  { href: "/web/guides/instrus-premier-morceau", label: "Premier morceau", question: "Où trouver des instrus pour sortir mon premier morceau ?" },
  { href: "/web/guides/prod-trap-pas-chere", label: "Prod trap pas chère", question: "Où trouver une prod trap pas chère pour poser ?" },
  { href: "/web/guides/beat-drill-premier-son", label: "Beat drill", question: "Où acheter un beat drill pour un premier son ?" },
  { href: "/web/guides/prods-lofi", label: "Prods lofi", question: "Où trouver des prods lofi à acheter pour poser ?" },
  { href: "/web/guides/prods-cloud-rap-emo-trap", label: "Cloud rap et emo trap", question: "Où trouver des prods cloud rap ou emo trap ?" },
] as const;

/** Tous les guides : la page Guides et le llms.txt lisent cette liste. */
export const GUIDES = [...GUIDES_ACHAT, ...GUIDES_STYLES, ...GUIDES_LICENCE, ...GUIDES_SUR_MESURE] as const;

export type GuideLink = { href: string; label: string; question: string };

/** La page qui range tous les guides par thème ; le pied de page y mène, thème par thème. */
export const GUIDES_PAGE = "/web/guides";

/** Les quatre thèmes des guides, dans l'ordre de la page Guides ; « id » : l'ancre du thème sur cette page. */
export const GUIDE_GROUPS: readonly { id: string; title: string; guides: readonly GuideLink[] }[] = [
  { id: "acheter", title: "Avant d’acheter", guides: GUIDES_ACHAT },
  { id: "styles", title: "Premier son et styles", guides: GUIDES_STYLES },
  { id: "licence", title: "Licences et prix", guides: GUIDES_LICENCE },
  { id: "sur-mesure", title: "Prod sur mesure", guides: GUIDES_SUR_MESURE },
];

/** Les « à lire aussi » d'un guide : les autres guides de son thème, pas les vingt autres. */
export function guidesNear(href: string): GuideLink[] {
  const group = GUIDE_GROUPS.find((g) => g.guides.some((x) => x.href === href));
  return (group?.guides ?? GUIDES).filter((g) => g.href !== href);
}
