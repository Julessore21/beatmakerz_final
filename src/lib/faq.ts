import { SITE } from "./site";

/**
 * Les questions fréquentes, seule source : la page FAQ les affiche, le JSON-LD FAQPage et le llms.txt les reprennent
 * mot pour mot. Une réponse peut porter un lien : son libellé est un passage de la réponse.
 */
export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const FAQ_GROUPS: { title: string; items: FaqItem[] }[] = [
  {
    title: "Acheter une prod",
    items: [
      { q: "Qu’est-ce que je reçois après l’achat ?", a: "La prod en MP3 ou en WAV, au choix. Les deux sont à télécharger dans ton compte dès que le paiement est validé." },
      { q: "MP3 ou WAV, je prends quoi ?", a: "Le MP3 est léger et se lit partout : parfait pour écrire et poser. Le WAV est le format des logiciels de studio : prends-le pour enregistrer ou l’envoyer à ton ingé son. Le prix est le même. Quand une prod n’existe qu’en MP3, son WAV est fait à partir du MP3 : même son, autre format." },
      { q: "Je dois créer un compte ?", a: "Seulement au moment de payer. Tu peux écouter et remplir ton panier sans compte ; il te suit quand tu te connectes." },
      { q: "Quels moyens de paiement ?", a: "La carte bancaire (Visa, Mastercard, American Express) via Stripe, notre prestataire de paiement sécurisé. Nous ne voyons jamais tes données bancaires." },
      { q: "Je peux écouter avant d’acheter ?", a: "Oui, chaque prod a son extrait. Lance-le depuis le catalogue ou sa fiche : le lecteur te suit sur tout le site." },
      {
        q: "Je n’arrive pas à télécharger mon fichier.",
        a: `Chaque clic sur « MP3 » ou « WAV » dans ton compte crée un lien valable quelques minutes. Si ça bloque encore, écris-nous à ${SITE.email}.`,
        link: { href: `mailto:${SITE.email}`, label: SITE.email },
      },
    ],
  },
  {
    title: "La licence",
    items: [
      { q: "Je peux sortir mon morceau sur les plateformes ?", a: "Oui. La licence permet l’usage personnel et commercial : streaming, clips, scène." },
      { q: "La prod est exclusive ?", a: "Non, la licence du catalogue n’est pas exclusive : d’autres artistes peuvent acheter la même prod. Tu veux une exclusivité ? Demande une prod sur mesure, ou écris-nous pour une prod du catalogue." },
      { q: "Je peux revendre la prod ?", a: "Non. La revente ou la redistribution de la prod elle-même est interdite, quelle que soit la licence." },
    ],
  },
  {
    title: "Prod sur mesure",
    items: [
      { q: "Comment ça marche ?", a: "Tu remplis un court brief (genre, ambiance, tempo, références), tu paies, et on compose ta prod. On te recontacte par mail pour la suite et la livraison." },
      { q: "Qu’est-ce qui change avec une prod sur mesure ?", a: "Elle est exclusive : elle n’est vendue qu’à toi, n’est jamais remise en vente sur le site, et tu reçois un contrat de cession." },
    ],
  },
  {
    title: "Remboursement",
    items: [
      {
        q: "Je peux être remboursé ?",
        a: "Les fichiers étant livrés tout de suite, le droit de rétractation prend fin au premier téléchargement (tu l’acceptes en cochant la case avant de payer). En cas de problème technique avéré avec un fichier, écris-nous. Détails sur la page rétractation.",
        link: { href: "/web/retractation", label: "rétractation" },
      },
    ],
  },
];
