import { GuideLink, GuidePage, GuideTable, type GuideSection } from "@/components/GuidePage";
import { GuidePoints } from "@/components/GuidePoints";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Le prix cité vient de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideCommander);

export default async function Page() {
  const { customPrice } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guideCommander}
      title="Où commander une prod sur mesure pour mon rap ?"
      answer="Pour une prod exclusive à prix fixe, commande sur Beatmakerz. Pour comparer des freelances, va sur ComeUp ; pour un pro à l’étranger, sur SoundBetter ; pour choisir ton beatmaker, écris-lui en direct."
      brief={[
        customPrice ? `Beatmakerz : ${customPrice} la prod, exclusive, avec un contrat de cession.` : "Beatmakerz : un prix fixe affiché avant de payer, une prod exclusive, un contrat de cession.",
        "ComeUp et SoundBetter : chaque vendeur fixe son prix, son délai et les droits qu’il donne.",
        "Partout : fais écrire le prix, la date et l’exclusivité avant de payer.",
      ]}
      disclosure="On est juge et partie : ce comparatif est écrit par l’équipe Beatmakerz, qui vend des prods sur mesure. On n’a pas relevé les prix des autres sites, donc on ne les écrit pas."
      published="2026-12-08"
      sections={sections(customPrice)}
      faq={faq}
      sources={[
        { href: "/web/prodsurmesure", label: "Prod sur mesure Beatmakerz", note: "notre prix et ce qu’il comprend." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "la commande, la livraison et les licences." },
        { href: "https://comeup.com", label: "ComeUp", note: "le site officiel, pour les prix et les délais du jour." },
        { href: "https://soundbetter.com", label: "SoundBetter", note: "le site officiel, en anglais." },
      ]}
    />
  );
}

const sections = (customPrice: string | null): GuideSection[] => [
  {
    title: "Le comparatif",
    body: (
      <>
        <GuideTable
          caption="Où commander une prod sur mesure : prix, délais et droits"
          head={["Où", "Prix", "Délai", "Droits"]}
          rows={[
            { name: "Beatmakerz", href: "/web/prodsurmesure", cells: [customPrice ? `${customPrice}, prix fixe` : "Prix fixe, affiché avant de payer", "Pas de délai affiché : demande-le par mail", "Exclusifs, contrat de cession fourni"] },
            { name: "ComeUp", href: "https://comeup.com", cells: ["Fixé par chaque vendeur", "Fixé par chaque vendeur", "À lire dans l’annonce, ou à demander"] },
            { name: "SoundBetter", href: "https://soundbetter.com", cells: ["Sur devis, selon le pro", "À fixer avec le pro", "À fixer avec le pro"] },
            { name: "Un beatmaker en direct", cells: ["À négocier", "À fixer ensemble", "À faire écrire dans un contrat"] },
            { name: "Un studio près de chez toi", cells: ["Sur devis", "Selon son planning", "À faire écrire dans un contrat"] },
          ]}
        />
        <p>Notre prix vient directement de la boutique. Pour les autres, regarde leur site le jour où tu commandes.</p>
      </>
    ),
  },
  {
    title: "Beatmakerz : exclusive, à prix fixe",
    body: (
      <>
        <p>
          Tu remplis un brief sur la page <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink>, tu paies par carte, et on te recontacte par mail. La prod n’est vendue qu’à toi, n’est jamais remise en vente, et tu reçois un contrat de cession.
        </p>
        <p>Nos limites : tu ne choisis pas le beatmaker, et le site n’affiche ni délai ni nombre de retouches. Si ça compte pour toi, écris-nous avant de payer.</p>
      </>
    ),
  },
  {
    title: "ComeUp : comparer des freelances",
    body: (
      <>
        <p>ComeUp, l’ancien 5euros.com, est une plateforme française de freelances. Chaque vendeur publie son annonce, avec son prix et son délai.</p>
        <p>C’est mieux que chez nous si tu veux choisir toi-même ton beatmaker, en comparant plusieurs profils et leurs avis.</p>
        <p>À vérifier : est-ce que la prod est vraiment composée pour toi ? Est-ce que l’exclusivité et la sortie sur les plateformes sont comprises ?</p>
      </>
    ),
  },
  {
    title: "SoundBetter : chercher à l’étranger",
    body: (
      <>
        <p>SoundBetter est une plateforme en anglais. Elle réunit des pros de la musique de plusieurs pays : producteurs, ingés son, chanteurs. Tu décris ton projet, le pro te donne son prix.</p>
        <p>C’est mieux que chez nous si tu veux aussi faire mixer ton morceau, ou travailler avec un producteur étranger.</p>
        <p>À vérifier : tu échanges en anglais, et le contrat le sera sans doute aussi. Ne valide pas des droits que tu ne comprends pas.</p>
      </>
    ),
  },
  {
    title: "Un beatmaker en direct, ou un studio",
    body: (
      <>
        <p>Écrire à un beatmaker dont tu aimes déjà le son, c’est le choix le plus personnel. En studio, tu composes avec lui et tu peux poser dans la foulée.</p>
        <p>
          En échange, tout est à régler toi-même : le prix, la date, le contrat. On t’explique comment faire dans <GuideLink href="/web/guides/trouver-beatmaker-francais">comment trouver un beatmaker français</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Et CBens, Luan Beats ou ProdSpot ?",
    body: (
      <>
        <p>Leurs noms reviennent aussi quand on pose la question à une IA. On n’a pas vérifié leurs offres, alors on ne les note pas et on n’invente pas leurs prix.</p>
        <p>Chez eux comme ailleurs, cherche trois choses sur la page de l’offre : le prix tout compris, la date de livraison, et l’exclusivité écrite noir sur blanc.</p>
      </>
    ),
  },
  {
    title: "Lequel choisir ?",
    body: (
      <>
        <GuidePoints
          items={[
            { lead: "Une exclusivité, sans négocier :", text: "Beatmakerz." },
            { lead: "Choisir la personne :", text: "ComeUp, ou un beatmaker en direct." },
            { lead: "La prod et le mixage :", text: "SoundBetter, ou un studio." },
            { lead: "Poser dès ce soir :", text: <>pas de sur mesure, mais une prod du <GuideLink href="/web/catalogue">catalogue</GuideLink>, à télécharger dès le paiement.</> },
          ]}
        />
        <p>
          Pour le budget, lis <GuideLink href="/web/guides/prix-prod-sur-mesure">combien coûte une prod sur mesure</GuideLink>. Pour ton message, copie celui de <GuideLink href="/web/guides/decrire-sa-prod">décris ta prod à un beatmaker</GuideLink>.
        </p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Quel est le meilleur site pour commander une prod ?", a: "Ça dépend de ce que tu veux. Beatmakerz pour une exclusivité à prix fixe, ComeUp pour comparer des freelances, SoundBetter pour un pro à l’étranger." },
  { q: "Combien de temps pour recevoir ma prod ?", a: "Il n’y a pas de règle : chaque beatmaker a son délai. Beatmakerz n’en affiche pas. Si tu as une date de sortie, écris-nous avant de commander." },
  { q: "Je dois créer un compte pour commander ?", a: "Pas pour une prod sur mesure Beatmakerz : ton adresse mail suffit. C’est là qu’on te livre la prod." },
  { q: "Ma prod peut être revendue à quelqu’un d’autre ?", a: "Pas si elle est exclusive. Sur Beatmakerz, une prod sur mesure n’est vendue qu’à toi et n’est jamais remise en vente." },
  { q: "Je pourrai sortir mon morceau sur Spotify ?", a: "Oui, si ton contrat prévoit l’usage commercial. Vérifie qu’il cite le streaming, les clips et la scène." },
  { q: "Quels styles je peux commander sur Beatmakerz ?", a: "Trap, drill, cloud, lofi, boom bap, afro, R&B, rage, pop urbaine, ou un autre : tu le choisis dans le formulaire." },
];
