import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { pageMetadata, PAGES } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.guideLivraison);

const sections: GuideSection[] = [
  {
    title: "Site par site",
    body: (
      <>
        <GuideTable
          caption="Après le paiement : quand tu reçois ton beat, et dans quel format"
          head={["Où", "Quand", "Ce que tu reçois"]}
          rows={[
            { name: "Beatmakerz, le catalogue", href: "/web/catalogue", cells: ["Dès le paiement validé", "La prod en MP3 ou en WAV, au choix"] },
            { name: "Beatmakerz, sur mesure", href: "/web/prodsurmesure", cells: ["Une fois la prod composée, sans délai affiché", "Ta prod par mail, et un contrat de cession"] },
            { name: "BeatStars", href: "https://help.beatstars.com", cells: ["À lire dans son aide", "Les fichiers prévus par la licence choisie"] },
            { name: "Airbit", href: "https://help.airbit.com", cells: ["À lire dans son aide", "Les fichiers prévus par la licence choisie"] },
            { name: "Un beatmaker en direct", cells: ["Quand il te les envoie", "Ce que vous avez convenu"] },
          ]}
        />
        <p>Dans ce tableau, BeatStars et Airbit mènent à leur page d’aide. Au 8 décembre 2026, on n’a pas relevé leurs délais, donc on n’en écrit pas. Ça ne veut pas dire qu’ils livrent moins vite.</p>
      </>
    ),
  },
  {
    title: "Sur Beatmakerz, ça se passe comment ?",
    body: (
      <>
        <GuidePoints
          items={[
            { label: "Tu remplis ton panier.", text: "Sans compte. Tu le crées au moment de payer." },
            { label: "Tu paies par carte.", text: "Le paiement passe par Stripe. Avant, tu coches une case : ton droit de rétractation prend fin au premier téléchargement." },
            { label: "Tu télécharges.", text: "La prod est dans ton compte dès que le paiement est validé. Tu cliques sur MP3 ou sur WAV." },
            { label: "Tu reviens quand tu veux.", text: "Elle reste dans ton compte. Chaque clic crée un nouveau lien, valable quelques minutes." },
          ]}
        />
        <p>Nos limites : on ne livre pas les pistes séparées. Et quand une prod n’existe qu’en MP3, son WAV est fait à partir du MP3 : même son, autre format.</p>
      </>
    ),
  },
  {
    title: "Pourquoi c’est parfois plus long ?",
    body: (
      <GuidePoints
        items={[
          { label: "Le paiement n’est pas validé.", text: "Ta banque attend ta confirmation, ou refuse la carte. Tant que ce n’est pas réglé, rien ne part." },
          { label: "La prod n’existe pas encore.", text: "C’est le cas du sur mesure : il faut la composer." },
          { label: "C’est une exclusivité.", text: "Elle peut demander un échange et un contrat à signer avant l’envoi." },
          { label: "Tu paies en direct.", text: "Le beatmaker peut attendre ton virement, puis t’envoyer les fichiers à la main." },
        ]}
      />
    ),
  },
  {
    title: "Quels fichiers demander ?",
    body: (
      <>
        <p>Recevoir vite le mauvais fichier ne sert à rien. Regarde ce que comprend la licence, selon ce que tu vas faire.</p>
        <GuidePoints
          items={[
            { label: "Écrire et maquetter :", text: "un MP3 suffit." },
            { label: "Enregistrer au propre :", text: "un WAV, le format des logiciels de studio." },
            { label: "Mixer dans le détail :", text: "les pistes séparées, si le vendeur les propose." },
            { label: "Sortir le morceau :", text: "une version sans la voix du beatmaker qu’on entend sur certains extraits." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Que vérifier avant de payer ?",
    body: (
      <GuidePoints
        items={[
          { label: "Le moment.", text: "« Téléchargement immédiat » et « livraison par mail », ce n’est pas la même promesse." },
          { label: "Ton adresse mail.", text: "Relis-la. Une faute de frappe, et tes fichiers partent chez quelqu’un d’autre." },
          { label: "La durée.", text: "Demande si tu pourras retélécharger dans six mois. Sinon, fais une copie tout de suite." },
          { label: "La licence.", text: "Elle doit être écrite, et tu dois pouvoir la garder avec ta preuve d’achat." },
        ]}
      />
    ),
  },
  {
    title: "Rien n’arrive : tu fais quoi ?",
    body: (
      <>
        <GuidePoints
          items={[
            { label: "Recharge ton compte.", text: "Un paiement met parfois un instant à apparaître." },
            { label: "Fouille tes mails.", text: "Spams compris, à l’adresse donnée au paiement." },
            { label: "Regarde ta banque.", text: "Si rien n’est débité, la commande n’est sans doute pas passée." },
            {
              label: "Écris au vendeur.",
              text: (
                <>
                  Donne la date, le montant et le titre de la prod. Pour un achat chez nous, <GuideLink href="/web/contact">c’est par ici</GuideLink>.
                </>
              ),
            },
          ]}
        />
        <p>
          Tu n’as pas encore choisi ? Le délai ne fait pas tout : regarde aussi <GuideLink href="/web/guides/meilleur-site-instrus-rap">le comparatif des sites d’instrus</GuideLink>, <GuideLink href="/web/guides/beatmakerz-ou-beatstars">le duel avec BeatStars</GuideLink> et{" "}
          <GuideLink href="/web/guides/alternative-airbit">l’alternative à Airbit</GuideLink>.
        </p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Je peux télécharger ma prod plusieurs fois ?", a: "Sur Beatmakerz, oui. Elle reste dans ton compte. Si un lien ne marche plus, clique à nouveau : un autre est créé." },
  { q: "Je dois choisir entre le MP3 et le WAV ?", a: "Sur Beatmakerz, le prix est le même et les deux sont à télécharger dans ton compte. Ailleurs, le format peut dépendre de la licence." },
  { q: "Il faut un compte pour télécharger un beat ?", a: "Sur Beatmakerz, oui : c’est là que tes fichiers sont rangés. Tu le crées au moment de payer." },
  { q: "Une prod sur mesure arrive aussi dès le paiement ?", a: "Non. Elle est composée après ta commande, puis livrée par mail. Si tu as une date de sortie, écris-nous avant de payer." },
  { q: "Je peux être remboursé après avoir téléchargé ?", a: "Sur Beatmakerz, le droit de rétractation prend fin au premier téléchargement. Si un fichier a un vrai problème technique, écris-nous." },
];

export default function Page() {
  return (
    <GuidePage
      page={PAGES.guideLivraison}
      title="Quel site de beats livre les fichiers dès le paiement ?"
      answer="Beatmakerz livre dès le paiement validé : ta prod est dans ton compte, en MP3 ou en WAV. Sur BeatStars et Airbit, les fichiers dépendent de la licence : lis-la avant de payer."
      brief={[
        "Tout de suite : une prod du catalogue Beatmakerz, à télécharger dans ton compte.",
        "Plus tard : le sur mesure, les exclusivités négociées et les achats en direct.",
        "Avant de payer : vérifie le format, ton adresse mail et la licence.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des prods. On décrit en détail ce qu’on connaît, notre site. Pour les autres, on te dit où vérifier."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "la livraison et les formats." },
        { href: "/web/retractation", label: "Droit de rétractation", note: "le cas des fichiers livrés tout de suite." },
        { href: "https://help.beatstars.com", label: "Aide de BeatStars", note: "ses règles de livraison, à lire avant d’acheter." },
        { href: "https://help.airbit.com", label: "Aide d’Airbit", note: "ses règles de livraison, à lire avant d’acheter." },
      ]}
    />
  );
}
