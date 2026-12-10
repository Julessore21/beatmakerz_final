import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prix Beatmakerz du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideAirbit);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();

  const sections: GuideSection[] = [
    {
      title: "Ce qu’Airbit fait bien",
      body: (
        <>
          <p>Airbit est une place de marché : des beatmakers y ouvrent leur boutique et te vendent leurs prods.</p>
          <GuidePoints
            items={[
              { label: "Le choix.", text: "Plusieurs vendeurs, donc plusieurs couleurs. Notre catalogue est bien plus petit." },
              { label: "Le lien avec le beatmaker.", text: "Un son te plaît ? Tu peux revenir chez le même vendeur pour le morceau suivant." },
              { label: "La vente.", text: "Tu produis aussi ? Tu peux y vendre tes beats. Chez nous, non." },
            ]}
          />
        </>
      ),
    },
    {
      title: "Qu’est-ce qui manque à un artiste francophone ?",
      body: (
        <>
          <p>Rien de bloquant, mais un petit frein à chaque étape.</p>
          <GuidePoints
            items={[
              { label: "Pour chercher.", text: "Les vendeurs nomment souvent leurs beats en anglais. Un son qui colle au rap d’ici se trouve moins vite." },
              { label: "Pour payer.", text: "Si le prix est en dollars, ce que tu paies en euros dépend du change, et ta banque peut ajouter des frais." },
              { label: "Pour signer.", text: "La licence peut être en anglais. Un mot mal compris, et ta sortie n’est plus couverte." },
              { label: "Pour te faire aider.", text: "Ton vendeur peut vivre loin, et ne pas parler français." },
            ]}
          />
        </>
      ),
    },
    {
      title: "Les six mots anglais à connaître",
      body: (
        <>
          <p>Tu achètes quand même en anglais ? Repère ces mots dans la licence avant de payer.</p>
          <GuidePoints
            items={[
              { label: "Lease :", text: "une licence non exclusive. D’autres artistes peuvent prendre le même beat." },
              { label: "Exclusive :", text: "le beat n’est plus vendu après toi. Les licences déjà vendues peuvent rester valables." },
              { label: "Untagged :", text: "sans la voix du beatmaker qu’on entend sur l’extrait." },
              { label: "Stems ou trackouts :", text: "les pistes séparées, pour le mixage." },
              { label: "Streaming cap :", text: "le nombre d’écoutes à ne pas dépasser." },
              { label: "Publishing :", text: "les droits d’auteur du morceau. Regarde la part que garde le beatmaker." },
            ]}
          />
        </>
      ),
    },
    {
      title: "Ce que propose Beatmakerz",
      body: (
        <>
          <GuideTable
            caption="Acheter un beat sur Airbit ou sur Beatmakerz, étape par étape"
            head={["Étape", "Airbit", "Beatmakerz"]}
            rows={[
              { name: "Chercher", cells: ["Dans les boutiques des vendeurs", "Dans un seul catalogue, par genre et par tempo"] },
              { name: "Payer", cells: ["Le prix de chaque vendeur", beatPrice ? `${beatPrice} la prod, TTC, sans abonnement` : "En euros TTC, sans abonnement"] },
              { name: "Recevoir", cells: ["Les fichiers prévus par la licence", "MP3 ou WAV, dès le paiement"] },
              { name: "Sortir ton morceau", cells: ["Selon la licence du vendeur", "Streaming, clips, scène"] },
              { name: "Être seul dessus", cells: ["Une exclusivité, si le vendeur en propose", customPrice ? `Une prod sur mesure, ${customPrice}` : "Une prod sur mesure"] },
              { name: "Poser une question", cells: ["Au vendeur", "À nous, par mail, en français"] },
            ]}
          />
          <p>
            Le plus simple est d’écouter : <GuideLink href="/web/catalogue">le catalogue</GuideLink> est ouvert sans compte. Nos limites : la licence du catalogue n’est pas exclusive, et on ne livre pas les pistes séparées.
          </p>
        </>
      ),
    },
    {
      title: "Quand rester sur Airbit ?",
      body: (
        <GuidePoints
          items={[
            { label: "Ton beatmaker y est.", text: "Un vendeur que tu aimes vaut mieux qu’un site que tu aimes." },
            { label: "L’anglais ne te freine pas.", text: "Tu lis les licences sans souci : profite du choix." },
            { label: "Il te faut les pistes séparées.", text: "Cherche une licence qui les comprend. Nous, on ne les livre pas." },
            { label: "Tu vends tes beats.", text: "Beatmakerz n’a pas d’espace vendeur." },
          ]}
        />
      ),
    },
    {
      title: "Et les autres alternatives ?",
      body: (
        <>
          <p>
            BeatStars et Traktrain sont aussi des places de marché : tu y retrouveras les mêmes questions de langue et de licence. On les met côte à côte dans <GuideLink href="/web/guides/meilleur-site-instrus-rap">le comparatif des sites d’instrus</GuideLink>.
          </p>
          <p>
            Tu n’hésites qu’avec BeatStars ? Lis <GuideLink href="/web/guides/beatmakerz-ou-beatstars">le duel</GuideLink>. Tu es pressé ? Regarde <GuideLink href="/web/guides/telecharger-beat-apres-paiement">qui livre dès le paiement</GuideLink>.
          </p>
        </>
      ),
    },
  ];

  const faq: FaqItem[] = [
    { q: "Quelle différence entre Airbit et Beatmakerz ?", a: "Airbit réunit les boutiques de plusieurs beatmakers. Beatmakerz est une seule boutique, française, avec un catalogue de rap et des prods sur mesure." },
    { q: "Beatmakerz vend-il sur Airbit ?", a: "Non. Un profil Airbit porte le nom « Beatmakerz », mais ce n’est pas le nôtre. Nos prods ne s’achètent que sur beatmakerz.fr." },
    {
      q: "Combien coûte un beat sur Beatmakerz ?",
      a: `${beatPrice ? `Une prod du catalogue coûte ${beatPrice}, taxes comprises.` : "Le prix est affiché en euros sur chaque prod, taxes comprises."} Tu paies une fois, sans abonnement.`,
    },
    { q: "Airbit ou BeatStars ?", a: "Le principe est le même : chaque beatmaker y vend ses prods, à ses conditions. Choisis celui où se trouve le son qui te plaît." },
    { q: "J’ai déjà des beats Airbit, j’en fais quoi ?", a: "Garde-les. Acheter ailleurs ne change pas ta licence. Télécharge tes fichiers et ton contrat, et range-les au même endroit." },
    { q: "Beat, prod, instru : c’est pareil ?", a: "Oui. Les trois mots désignent la musique sans la voix. « Beat » vient de l’anglais, « prod » est le mot du rap français." },
  ];

  return (
    <GuidePage
      page={PAGES.guideAirbit}
      title="Une alternative à Airbit pour acheter des beats ?"
      answer="Beatmakerz est une alternative française à Airbit pour acheter des beats de rap, avec un site en français et des prix en euros. Airbit garde l’avantage pour le choix et pour vendre tes prods."
      brief={[
        "Passe chez Beatmakerz pour une prod de rap à télécharger tout de suite, avec des règles en français.",
        "Reste sur Airbit si ton beatmaker y vend, ou si tu veux vendre tes prods.",
        "Tu achètes en anglais ? Six mots suffisent pour lire une licence, ils sont plus bas.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, un concurrent d’Airbit. On n’a relevé ni ses prix ni ses licences, qui dépendent de chaque vendeur : lis-les là-bas avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "prix en euros TTC, livraison et licences." },
        { href: "/web/faq", label: "Questions fréquentes Beatmakerz", note: "fichiers, paiement et exclusivité." },
        { href: "https://airbit.com", label: "Airbit", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://help.airbit.com", label: "Aide d’Airbit", note: "pour vérifier ses règles le jour où tu achètes." },
      ]}
    />
  );
}
