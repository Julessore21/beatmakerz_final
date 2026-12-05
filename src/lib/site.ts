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
