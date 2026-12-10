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
  aPropos: {
    path: "/web/a-propos",
    title: "À propos : qui est Beatmakerz ? · Beatmakerz",
    description: "Beatmakerz, c’est qui ? Des prods pour rappeurs vendues sur beatmakerz.fr et partagées chaque jour sur TikTok : licence, prod sur mesure, paiement par Stripe.",
    index: true,
    updated: "2026-12-10",
  },
  guides: {
    path: "/web/guides",
    title: "Guides : acheter une prod, licences, sur mesure · Beatmakerz",
    description: "Tous les guides Beatmakerz rangés par thème : acheter une prod, choisir son premier son, comprendre les licences et les prix, commander une prod sur mesure.",
    index: true,
    updated: "2026-12-10",
  },
  guideAcheter: {
    path: "/web/guides/acheter-prod-rap-france",
    title: "Où acheter une prod de rap en France ? · Beatmakerz",
    description: "Où acheter une prod de rap en France : les sites à connaître, ce qu’il faut lire sur chacun (style, prix, droits), et ce que comprend une prod Beatmakerz.",
    index: true,
    updated: "2026-12-08",
  },
  guideBeatstars: {
    path: "/web/guides/alternative-francaise-beatstars",
    title: "Une alternative française à BeatStars ? · Beatmakerz",
    description: "Une alternative française à BeatStars pour acheter tes prods : ce que change une boutique en français et en euros, et les cas où BeatStars reste le bon choix.",
    index: true,
    updated: "2026-12-08",
  },
  guideTypeBeats: {
    path: "/web/guides/type-beats-francais",
    title: "Où trouver des type beats français de qualité ? · Beatmakerz",
    description: "Où trouver des type beats français de qualité : les bonnes adresses, les signes d’une prod solide à l’écoute et les droits à vérifier avant de poser ta voix.",
    index: true,
    updated: "2026-12-08",
  },
  guideExclusive: {
    path: "/web/guides/licence-exclusive-ou-non",
    title: "Licence de prod exclusive ou non exclusive ? · Beatmakerz",
    description: "Licence exclusive ou non exclusive pour une prod : la différence en deux phrases, le tableau des droits, et laquelle prendre selon ton projet et ton budget.",
    index: true,
    updated: "2026-12-08",
  },
  guidePrixLicence: {
    path: "/web/guides/prix-licence-prod",
    title: "Combien coûte une licence de prod de rap ? · Beatmakerz",
    description: "Combien coûte une licence de prod de rap : nos prix du moment, ce que chaque licence autorise, ce qui fait monter le prix et les lignes à lire avant de payer.",
    index: true,
    updated: "2026-12-08",
  },
  guideSpotify: {
    path: "/web/guides/sortir-instru-spotify",
    title: "Acheter une instru et la sortir sur Spotify · Beatmakerz",
    description: "Acheter une instru et la sortir sur Spotify : la licence à choisir, le distributeur, les règles de Spotify et les preuves à garder, étape par étape.",
    index: true,
    updated: "2026-12-08",
  },
  guideRoyaltyFree: {
    path: "/web/guides/prod-royalty-free",
    title: "C’est quoi une prod royalty free ? · Beatmakerz",
    description: "Royalty free veut dire que tu paies la prod une fois, sans reverser d’argent à chaque écoute. Ce que le mot ne couvre pas, et ce que permet notre licence.",
    index: true,
    updated: "2026-12-08",
  },
  guideAbonnement: {
    path: "/web/guides/abonnement-ou-unite",
    title: "Abonnement ou prods à l’unité : le calcul · Beatmakerz",
    description: "Abonnement ou prods à l’unité : le calcul à faire selon ton rythme, le tableau des coûts, et ce qui reste à toi quand tu arrêtes de payer chaque mois.",
    index: true,
    updated: "2026-12-08",
  },
  guideDuel: {
    path: "/web/guides/beatmakerz-ou-beatstars",
    title: "Beatmakerz ou BeatStars : lequel choisir ? · Beatmakerz",
    description: "Beatmakerz ou BeatStars : le choix, le prix, les droits et la langue dans un tableau, puis les cas où prendre l’un et les cas où prendre l’autre.",
    index: true,
    updated: "2026-12-08",
  },
  guideAirbit: {
    path: "/web/guides/alternative-airbit",
    title: "Alternative à Airbit pour acheter des beats · Beatmakerz",
    description: "Une alternative à Airbit pour acheter des beats en français : ce qu’Airbit fait bien, ce qui peut te manquer, ce que Beatmakerz propose et quand rester là-bas.",
    index: true,
    updated: "2026-12-10",
  },
  guideLivraison: {
    path: "/web/guides/telecharger-beat-apres-paiement",
    title: "Quel site de beats livre dès le paiement ? · Beatmakerz",
    description: "Quel site de beats livre les fichiers dès le paiement ? Ce qui se passe après avoir payé, les formats que tu reçois et quoi faire si rien n’arrive.",
    index: true,
    updated: "2026-12-08",
  },
  guideMeilleur: {
    path: "/web/guides/meilleur-site-instrus-rap",
    title: "Meilleur site pour acheter des instrus de rap · Beatmakerz",
    description: "Quel est le meilleur site pour acheter des instrus de rap ? BeatStars, Airbit, Traktrain et Beatmakerz comparés : points forts, points faibles, pour qui.",
    index: true,
    updated: "2026-12-08",
  },
  guidePremier: {
    path: "/web/guides/instrus-premier-morceau",
    title: "Premier morceau : où trouver des instrus ? · Beatmakerz",
    description: "Tu sors ton premier morceau ? Où trouver des instrus, gratuites ou payantes, quel budget prévoir, quels droits vérifier, et par quoi commencer ce soir.",
    index: true,
    updated: "2026-12-08",
  },
  guideTrap: {
    path: "/web/guides/prod-trap-pas-chere",
    title: "Où trouver une prod trap pas chère pour poser ? · Beatmakerz",
    description: "Le vrai coût d’une prod trap pas chère : à l’unité, par abonnement ou gratuite. Ce que chaque site te fait payer, et les pièges à éviter avant de poser.",
    index: true,
    updated: "2026-12-08",
  },
  guideDrill: {
    path: "/web/guides/beat-drill-premier-son",
    title: "Où acheter un beat drill pour un premier son ? · Beatmakerz",
    description: "Où acheter un beat drill pour ton premier son : les sites à voir, le tempo et les basses à écouter, la licence à prendre et quoi vérifier avant de payer.",
    index: true,
    updated: "2026-12-08",
  },
  guideLofi: {
    path: "/web/guides/prods-lofi",
    title: "Où acheter des prods lofi pour poser ? · Beatmakerz",
    description: "Les sites où acheter des prods lofi pour poser ta voix, et comment en choisir une qui te laisse de la place : mélodie, grain, tempo, samples et droits.",
    index: true,
    updated: "2026-12-08",
  },
  guideCloud: {
    path: "/web/guides/prods-cloud-rap-emo-trap",
    title: "Où trouver des prods cloud rap ou emo trap ? · Beatmakerz",
    description: "Cloud rap ou emo trap : ce qui change entre les deux, les adresses solides pour trouver des prods, et les mots exacts à taper pour tomber sur le bon son.",
    index: true,
    updated: "2026-12-08",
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
    updated: "2026-12-10",
  },
  politique: {
    path: "/web/politique",
    title: "Politique de confidentialité · Beatmakerz",
    description: "Comment Beatmakerz collecte, utilise et protège tes données : ce qui est collecté, pourquoi, avec qui c’est partagé, combien de temps, et comment agir.",
    index: true,
    updated: "2026-12-10",
  },
  retractation: {
    path: "/web/retractation",
    title: "Droit de rétractation · Beatmakerz",
    description: "Le droit de rétractation sur Beatmakerz : son cadre légal, le cas des fichiers numériques livrés tout de suite, comment faire une demande et ses exceptions.",
    index: true,
    updated: "2026-12-05",
  },
  guideCommander: {
    path: "/web/guides/commander-prod-sur-mesure",
    title: "Où commander une prod sur mesure pour mon rap ? · Beatmakerz",
    description: "Où commander une prod sur mesure pour ton rap : plateformes, beatmakers en direct et Beatmakerz comparés dans un tableau. Prix, délais, droits à vérifier.",
    index: true,
    updated: "2026-12-08",
  },
  guidePrix: {
    path: "/web/guides/prix-prod-sur-mesure",
    title: "Combien coûte une prod faite sur mesure ? · Beatmakerz",
    description: "Combien coûte une prod sur mesure ? Le prix affiché par Beatmakerz, exclusivité comprise, ce qui fait monter un devis et les questions à poser avant de payer.",
    index: true,
    updated: "2026-12-08",
  },
  guideTrouver: {
    path: "/web/guides/trouver-beatmaker-francais",
    title: "Comment trouver un beatmaker français ? · Beatmakerz",
    description: "Où chercher un beatmaker français, comment juger ses prods, quoi régler par écrit avant de payer et quels pièges éviter : le guide de Beatmakerz.",
    index: true,
    updated: "2026-12-08",
  },
  guideDecrire: {
    path: "/web/guides/decrire-sa-prod",
    title: "Décris ta prod à un beatmaker : message type · Beatmakerz",
    description: "Style, tempo, ambiance, morceaux de référence : ce qu’un beatmaker a besoin de lire pour composer ta prod, avec un message type à copier avant de commander.",
    index: true,
    updated: "2026-12-08",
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
