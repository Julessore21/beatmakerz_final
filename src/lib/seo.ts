import type { Metadata } from "next";
import { cheapest, type Beat } from "./catalog";
import { formatPrice } from "./format";
import { absoluteUrl, SITE } from "./site";

/**
 * Le référencement de chaque page, au même endroit : titre (60 caractères au plus, la marque à la fin),
 * description (140 à 160 caractères), adresse, indexation, date de la dernière vraie modification.
 * Le sitemap, les métadonnées et le llms.txt lisent cette liste ; un test garde les longueurs.
 */
export type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** false : page privée ou d'issue (panier, compte, paiement), hors sitemap et en noindex. */
  index: boolean;
  /** Dernière vraie modification du contenu (AAAA-MM-JJ) : la date du sitemap. */
  updated: string;
};

export const PAGES = {
  home: {
    path: "/",
    title: "Beatmakerz · Prods pour rappeurs : trap, drill, cloud, lofi",
    description: "Beatmakerz : des prods pour rappeurs prêtes à poser. Trap, drill, cloud, lofi : écoute les extraits, prends la licence, télécharge tes fichiers dès le paiement.",
    index: true,
    updated: "2026-12-05",
  },
  catalogue: {
    path: "/web/catalogue",
    title: "Catalogue de prods trap, drill, cloud et lofi · Beatmakerz",
    description: "Toutes les prods Beatmakerz : trap, drill, cloud, lofi. Écoute les extraits, filtre par genre et par tempo, achète la licence et télécharge tout de suite.",
    index: true,
    updated: "2026-12-05",
  },
  surMesure: {
    path: "/web/prodsurmesure",
    title: "Prod sur mesure exclusive pour rappeurs · Beatmakerz",
    description: "Une prod composée pour toi : genre, tempo, ambiance et références. Licence exclusive, contrat de cession fourni, jamais remise en vente. Suivi par mail.",
    index: true,
    updated: "2026-12-05",
  },
  faq: {
    path: "/web/faq",
    title: "FAQ : licence, achat et téléchargement · Beatmakerz",
    description: "Les réponses avant et après l’achat d’une prod : fichiers reçus, licence commerciale, paiement par carte avec Stripe, prod sur mesure et remboursement.",
    index: true,
    updated: "2026-12-05",
  },
  contact: {
    path: "/web/contact",
    title: "Contact : une question sur une prod ? · Beatmakerz",
    description: "Une commande, une licence, une exclusivité ou un téléchargement qui bloque : écris à Beatmakerz. On répond par mail, en général dans la journée.",
    index: true,
    updated: "2026-12-05",
  },
  cgv: {
    path: "/web/cgv",
    title: "Conditions générales de vente · Beatmakerz",
    description: "Les conditions générales de vente de Beatmakerz : prix en euros TTC, commande, paiement Stripe, livraison des fichiers, licences et droit de rétractation.",
    index: true,
    updated: "2026-12-05",
  },
  cgu: {
    path: "/web/cgu",
    title: "Conditions générales d’utilisation · Beatmakerz",
    description: "Les conditions générales d’utilisation du site Beatmakerz : usage du site, comptes, achats, licences, propriété intellectuelle et protection des données.",
    index: true,
    updated: "2026-12-05",
  },
  mentions: {
    path: "/web/mentions",
    title: "Mentions légales · Beatmakerz",
    description: "Les mentions légales de Beatmakerz : éditeur du site, hébergement du site et des instrumentales, contact, propriété intellectuelle, cookies et droit applicable.",
    index: true,
    updated: "2026-12-05",
  },
  politique: {
    path: "/web/politique",
    title: "Politique de confidentialité · Beatmakerz",
    description: "Comment Beatmakerz collecte, utilise et protège tes données : ce qui est collecté, pourquoi, avec qui c’est partagé, combien de temps, et comment agir.",
    index: true,
    updated: "2026-12-05",
  },
  retractation: {
    path: "/web/retractation",
    title: "Droit de rétractation · Beatmakerz",
    description: "Le droit de rétractation sur Beatmakerz : son cadre légal, le cas des fichiers numériques livrés tout de suite, comment faire une demande et ses exceptions.",
    index: true,
    updated: "2026-12-05",
  },
  panier: {
    path: "/web/panier",
    title: "Ton panier · Beatmakerz",
    description: "Ton panier Beatmakerz : les prods choisies, leur licence, le total TTC et le paiement sécurisé par Stripe. Tes fichiers sont dans ton compte dès le paiement.",
    index: false,
    updated: "2026-12-05",
  },
  profil: {
    path: "/web/profil",
    title: "Connexion et création de compte · Beatmakerz",
    description: "Connecte-toi ou crée ton compte Beatmakerz : tes prods achetées t’y attendent, à télécharger quand tu veux. Ton panier te suit quand tu te connectes.",
    index: false,
    updated: "2026-12-05",
  },
  account: {
    path: "/web/account",
    title: "Mon compte et mes téléchargements · Beatmakerz",
    description: "Ton compte Beatmakerz : toutes tes prods achetées, leur licence et leurs fichiers MP3 ou WAV à télécharger quand tu veux, un nouveau lien à chaque clic.",
    index: false,
    updated: "2026-12-05",
  },
  checkout: {
    path: "/web/checkout",
    title: "Paiement · Beatmakerz",
    description: "Le paiement de ta commande Beatmakerz, sécurisé par Stripe. Une fois le paiement reçu, tes prods sont dans ton compte, prêtes à être téléchargées.",
    index: false,
    updated: "2026-12-05",
  },
  success: {
    path: "/web/checkout/success",
    title: "Paiement reçu · Beatmakerz",
    description: "Merci, c’est payé : tes prods Beatmakerz sont dans ton compte, prêtes à télécharger. Si elles n’apparaissent pas tout de suite, recharge la page un instant.",
    index: false,
    updated: "2026-12-05",
  },
  cancel: {
    path: "/web/checkout/cancel",
    title: "Paiement annulé · Beatmakerz",
    description: "Paiement annulé : rien n’a été débité sur ta carte. Ton panier Beatmakerz t’attend avec tes prods, tu peux reprendre ta commande quand tu veux.",
    index: false,
    updated: "2026-12-05",
  },
} satisfies Record<string, PageSeo>;

/**
 * Codes de validation de la Search Console (google-site-verification) et de Bing (msvalidate.01) :
 * posés seulement si les variables existent, à régler dans les variables de construction de l'hébergeur.
 * Une fois posés, ne jamais les retirer (la propriété serait perdue).
 */
export function siteVerification(env: Record<string, string | undefined> = process.env): Metadata["verification"] | undefined {
  const google = env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return undefined;
  return { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) };
}

/** L'image de partage générale (app/opengraph-image.tsx), en 1200 × 630. */
export const SHARE_IMAGE = { url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: "Beatmakerz · Des prods prêtes à poser" };

/**
 * Les métadonnées complètes d'une page : titre, description, canonical sur l'adresse officielle,
 * Open Graph et Twitter entiers (l'openGraph d'une page remplace celui du layout : on le renvoie toujours en entier).
 */
export function pageMetadata(page: Pick<PageSeo, "path" | "title" | "description"> & { index?: boolean; image?: { url: string; width?: number; height?: number; alt?: string } }): Metadata {
  const url = absoluteUrl(page.path);
  const image = page.image ?? SHARE_IMAGE;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    ...(page.index === false ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE.name,
      url,
      title: page.title,
      description: page.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image.url] },
  };
}

/** Coupe un texte à la dernière espace avant la limite (titres et descriptions générés depuis les données). */
export function cut(text: string, max: number): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max - 1);
  return `${head.slice(0, head.lastIndexOf(" ")).replace(/[\s,;:·–-]+$/, "")}…`;
}

/** Assemble des phrases dans l'ordre tant que la description tient en 160 caractères (au moins la première). */
export function fitDescription(sentences: string[], max = 160): string {
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) {
      if (!out) return cut(s, max);
      continue;
    }
    out = next;
  }
  return out;
}

/** Titre (60 caractères au plus) et description (160 au plus) d'une prod, tirés de ses vraies données. */
export function beatSeo(beat: Beat) {
  const genre = beat.genres[0];
  const price = cheapest(beat);
  const priceLabel = price ? formatPrice(price.priceCents, price.currency) : null;
  const brand = " · Beatmakerz";
  const candidates = [
    [beat.title, genre && `Prod ${genre.toLowerCase()}`, beat.bpm && `${beat.bpm} BPM`].filter(Boolean).join(" · "),
    [beat.title, genre && `Prod ${genre.toLowerCase()}`].filter(Boolean).join(" · "),
    `${beat.title} · Prod`,
  ];
  const title = candidates.map((c) => c + brand).find((t) => t.length <= 60) ?? cut(beat.title, 60 - brand.length) + brand;
  const sound = [genre ? `prod ${genre.toLowerCase()}` : "prod", beat.bpm ? `à ${beat.bpm} BPM` : null, beat.key ? `en ${beat.key}` : null].filter(Boolean).join(" ");
  const description = fitDescription([
    `${beat.title} : ${sound}, prête à poser.`,
    priceLabel && price ? `Écoute l’extrait et prends la licence ${price.code} à ${priceLabel}.` : "Écoute l’extrait sur Beatmakerz.",
    "Usage commercial : streaming, clips, scène.",
    "Fichiers à télécharger dès le paiement.",
    "Sur Beatmakerz.",
  ]);
  return { title, description };
}
