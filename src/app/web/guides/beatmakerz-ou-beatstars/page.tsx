import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prix Beatmakerz du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideDuel);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();

  const sections: GuideSection[] = [
    {
      title: "Le duel en un tableau",
      body: (
        <>
          <GuideTable
            caption="Beatmakerz ou BeatStars : qui a l’avantage, critère par critère"
            head={["Critère", "Beatmakerz", "BeatStars", "Avantage"]}
            rows={[
              { name: "Choix", cells: ["Un catalogue de rap : trap, drill, cloud, lofi", "Des beatmakers du monde entier", "BeatStars"] },
              { name: "Prix", cells: [beatPrice ? `${beatPrice} la prod, TTC` : "En euros TTC, affiché sur chaque prod", "Fixé par chaque vendeur", "Ça dépend de la prod"] },
              { name: "Droits", cells: ["Streaming, clips, scène ; non exclusive", "Ceux que chaque vendeur écrit", "Beatmakerz, pour la simplicité"] },
              { name: "Langue", cells: ["Tout en français", "Pour la licence, celle du vendeur", "Beatmakerz"] },
              { name: "Fichiers", cells: ["MP3 ou WAV, au même prix", "Selon le vendeur et la licence", "BeatStars, si tu veux les pistes"] },
            ]}
          />
          <p>Nos prix sont ceux de la boutique en ce moment. Sur BeatStars, ils changent d’un vendeur à l’autre : on n’en écrit aucun.</p>
        </>
      ),
    },
    {
      title: "Choisis Beatmakerz si…",
      body: (
        <GuidePoints
          items={[
            {
              label: "Tu veux poser ce soir.",
              text: (
                <>
                  Tu filtres <GuideLink href="/web/catalogue">le catalogue</GuideLink> par genre et par tempo, tu paies, tu télécharges.
                </>
              ),
            },
            { label: "Tu veux comprendre ce que tu signes.", text: "Les conditions sont en français et suivent le droit français." },
            { label: "Tu veux parler à quelqu’un.", text: "Un seul vendeur, qui répond par mail, en général dans la journée." },
            {
              label: "Tu veux être seul sur ta prod.",
              text: (
                <>
                  La <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink> est exclusive{customPrice ? `, à ${customPrice}` : ""}.
                </>
              ),
            },
          ]}
        />
      ),
    },
    {
      title: "Choisis BeatStars si…",
      body: (
        <GuidePoints
          items={[
            { label: "Tu sais déjà qui tu veux.", text: "Ton beatmaker préféré y vend ses prods ? Prends-les chez lui." },
            { label: "Tu sors du rap.", text: "Notre catalogue tourne autour du rap. Le leur couvre bien plus de styles." },
            { label: "Ton ingé son demande les pistes.", text: "On livre un MP3 ou un WAV, pas les pistes séparées. Là-bas, certains vendeurs les proposent." },
            { label: "Tu aimes fouiller.", text: "Si chercher pendant des heures fait partie du plaisir, tu seras mieux servi là-bas." },
          ]}
        />
      ),
    },
    {
      title: "Comment comparer les prix ?",
      body: (
        <>
          <p>Deux prix affichés ne veulent rien dire si tu n’achètes pas la même chose.</p>
          <GuidePoints
            items={[
              { label: "Compare les mêmes droits.", text: "Pars de ce que tu vas faire du morceau, puis cherche la licence qui le couvre." },
              { label: "Regarde le total.", text: "Devise, taxes, frais : seul compte le montant juste avant de payer." },
              { label: "Pense à la suite.", text: "Si une licence s’arrête à un nombre d’écoutes, ajoute le prix de la suivante." },
            ]}
          />
        </>
      ),
    },
    {
      title: "Et pour les droits ?",
      body: (
        <>
          <p>
            <strong>Chez Beatmakerz,</strong> la licence du catalogue permet de sortir ton morceau et de gagner de l’argent avec. Tu ne peux pas revendre la prod, et d’autres artistes peuvent l’acheter aussi.
          </p>
          <p>
            <strong>Sur BeatStars,</strong> tout dépend du vendeur. Sa licence peut être plus large que la nôtre, ou plus serrée. Cherche quatre mots avant de payer : écoutes, durée, clip, crédit.
          </p>
        </>
      ),
    },
    {
      title: "Tu hésites encore ?",
      body: (
        <>
          <p>Choisis une prod sur chaque site, au même tempo. Rappe le même couplet sur les deux extraits. Garde celle qui te donne envie d’écrire la suite : la prod compte plus que le site.</p>
          <p>
            Tu veux élargir ? Lis <GuideLink href="/web/guides/meilleur-site-instrus-rap">notre comparatif des sites d’instrus</GuideLink>, ou <GuideLink href="/web/guides/alternative-airbit">l’alternative à Airbit</GuideLink>.
          </p>
        </>
      ),
    },
  ];

  const faq: FaqItem[] = [
    { q: "Beatmakerz et BeatStars, c’est la même entreprise ?", a: "Non, elles n’ont aucun lien. Beatmakerz est une boutique française de prods. BeatStars est une place de marché où des beatmakers du monde entier vendent les leurs." },
    {
      q: "Lequel est le moins cher ?",
      a: `${beatPrice ? `Sur Beatmakerz, une prod du catalogue coûte ${beatPrice}.` : "Sur Beatmakerz, le prix est affiché sur chaque prod."} Sur BeatStars, chaque vendeur fixe le sien : tu peux trouver moins cher comme plus cher.`,
    },
    { q: "Lequel prendre pour sortir un morceau sur Spotify ?", a: "Les deux peuvent convenir. La licence Beatmakerz permet le streaming. Sur BeatStars, vérifie que la licence du vendeur le permet, et jusqu’à combien d’écoutes." },
    { q: "Lequel est le plus simple pour un premier son ?", a: "Beatmakerz, si tu veux tout lire en français et choisir dans un seul catalogue. BeatStars demande de comparer les vendeurs et leurs licences." },
    { q: "Je peux utiliser les deux sur un même projet ?", a: "Oui. Chaque morceau suit la licence de sa prod. Note laquelle va avec quel titre, et garde tes preuves d’achat." },
  ];

  return (
    <GuidePage
      page={PAGES.guideDuel}
      title="Beatmakerz ou BeatStars : lequel choisir ?"
      answer="Choisis Beatmakerz pour une prod de rap en français, à prix affiché en euros. Choisis BeatStars pour avoir plus de choix ou acheter à un beatmaker précis."
      brief={[
        "Beatmakerz : une boutique française, un seul vendeur, des règles simples.",
        "BeatStars : une place de marché mondiale, où chaque vendeur a son prix et sa licence.",
        "Rien ne t’enferme : une prod ici, la suivante là-bas, ça marche aussi.",
      ]}
      disclosure="Juge et partie : ce duel est écrit par l’équipe Beatmakerz. On donne l’avantage à BeatStars quand il le mérite. Ses prix et ses licences dépendent de chaque vendeur : lis-les là-bas avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "prix, fichiers, licences et droit français." },
        { href: "/web/faq", label: "Questions fréquentes Beatmakerz", note: "ce que permet notre licence." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://help.beatstars.com", label: "Aide de BeatStars", note: "pour vérifier ses règles le jour où tu achètes." },
      ]}
    />
  );
}
