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

/** Les guides pour acheter une prod, aussi liés depuis le catalogue. */
export const GUIDES_ACHAT = [
  { href: "/web/guides/acheter-prod-rap-france", label: "Acheter une prod", question: "Où acheter une prod de rap en France ?" },
  { href: "/web/guides/alternative-francaise-beatstars", label: "Alternative à BeatStars", question: "Une alternative française à BeatStars pour acheter des prods ?" },
  { href: "/web/guides/type-beats-francais", label: "Type beats français", question: "Où trouver des type beats français de qualité ?" },
] as const;

/** Tous les guides : le pied de page, les « à lire aussi » et le llms.txt lisent cette liste. */
export const GUIDES = [...GUIDES_ACHAT, ...GUIDES_SUR_MESURE] as const;
