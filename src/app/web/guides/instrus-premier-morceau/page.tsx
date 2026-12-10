import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec le prix Beatmakerz du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guidePremier);

export default async function Page() {
  const { beatPrice } = await fetchGuideFacts();

  const sections: GuideSection[] = [
    {
      title: "Où chercher quand tu débutes ?",
      body: (
        <>
          <GuideTable
            caption="Où trouver des instrus pour un premier morceau"
            head={["Où", "Pour quoi faire", "Le prix", "Le piège du débutant"]}
            rows={[
              { name: "YouTube", href: "https://www.youtube.com/results?search_query=type+beat", cells: ["Écouter, écrire, répéter", "Rien pour écouter", "Croire que « free » suffit pour sortir le morceau"] },
              { name: "Beatmakerz", href: "/web/catalogue", cells: ["Acheter ta première instru, en français", beatPrice ? `${beatPrice} la prod` : "Affiché sur chaque prod", "Te forcer : si rien ne te plaît chez nous, cherche ailleurs"] },
              { name: "BeatStars", href: "https://www.beatstars.com", cells: ["Comparer beaucoup de sons", "Fixé par chaque vendeur", "Chercher pendant des heures, et oublier de lire la licence"] },
              { name: "Airbit", href: "https://airbit.com", cells: ["Continuer à chercher, chez d’autres vendeurs", "Fixé par chaque vendeur", "Le même que sur BeatStars"] },
              { name: "Un ami qui fait des prods", cells: ["Apprendre à deux", "À voir ensemble", "Ne rien écrire, et se fâcher si le son marche"] },
            ]}
          />
          <p>BeatStars et Airbit ont bien plus de choix que nous. Notre avantage pour un premier achat : une seule licence à comprendre, en français.</p>
        </>
      ),
    },
    {
      title: "Gratuit ou payant ?",
      body: (
        <>
          <p>Gratuit pour apprendre, payant pour sortir.</p>
          <GuideTable
            caption="Instru gratuite ou achetée : ce que tu peux en faire"
            head={["Ce que tu veux faire", "Instru gratuite", "Instru achetée"]}
            rows={[
              { name: "Écrire et répéter chez toi", cells: ["Oui, c’est parfait", "Pas la peine de payer pour ça"] },
              { name: "Poster un extrait sur TikTok", cells: ["Si le beatmaker l’accepte, souvent avec son nom", "Oui, si la licence le prévoit"] },
              { name: "Sortir sur Spotify", cells: ["Rarement : il faut son accord écrit", "Oui, si le streaming est cité"] },
              { name: "Gagner de l’argent", cells: ["Seulement si c’est écrit", "Oui, avec une licence commerciale"] },
            ]}
          />
          <p>Zéro budget ? Envoie ta maquette au beatmaker : certains acceptent un crédit à la place d’un paiement. Fais-le confirmer par message.</p>
        </>
      ),
    },
    {
      title: "Quel budget prévoir ?",
      body: (
        <>
          <GuideTable
            caption="Le budget d’un premier morceau, poste par poste"
            head={["Poste", "Obligatoire ?", "Pour dépenser peu"]}
            rows={[
              { name: "L’instru", cells: ["Oui", beatPrice ? `Une seule, à l’unité : ${beatPrice} chez nous` : "Une seule, à l’unité"] },
              { name: "L’enregistrement", cells: ["Oui", "Un micro prêté, une pièce calme, un logiciel gratuit"] },
              { name: "Le mixage", cells: ["Pas pour un premier son", "Baisse l’instru jusqu’à ce que ta voix passe devant"] },
              { name: "La mise en ligne", cells: ["Oui, pour Spotify", "Un distributeur : certains se paient à l’année, d’autres prennent une part"] },
              { name: "La pochette", cells: ["Oui, pour Spotify", "Une photo que tu as prise"] },
            ]}
          />
          <p>On ne donne que notre prix : on n’a pas relevé ceux des autres. Si tu dois choisir, paie l’instru d’abord. Sans l’accord du beatmaker, tu ne peux pas sortir le morceau.</p>
        </>
      ),
    },
    {
      title: "Quels droits te faut-il ?",
      body: (
        <>
          <GuidePoints
            items={[
              { label: "Une licence écrite.", text: "Elle dit ce que tu peux faire de l’instru. Garde-la avec ta facture." },
              { label: "Le streaming et les clips.", text: "Les deux doivent être cités. Chez nous, ils le sont, avec la scène." },
              { label: "Non exclusive.", text: "D’autres rappeurs peuvent prendre la même instru. Pour un premier morceau, ce n’est pas un problème." },
              { label: "Pas de Content ID.", text: "Si ton distributeur te propose cette option de YouTube, dis non : elle est réservée à ceux qui ont l’exclusivité." },
            ]}
          />
          <p>
            Le morceau est prêt ? La suite est dans <GuideLink href="/web/guides/sortir-instru-spotify">sortir une instru sur Spotify</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Quel style choisir ?",
      body: (
        <>
          <p>Celui que tu écoutes tous les jours. Si tu hésites, chaque nom ouvre son guide.</p>
          <GuideTable
            caption="Quel style de rap pour un premier morceau"
            head={["Style", "Ce qui t’aide", "Ce qui est dur"]}
            rows={[
              { name: "Trap", href: "/web/guides/prod-trap-pas-chere", cells: ["Un rythme régulier, facile à suivre", "Beaucoup de monde en fait : il te faut une idée à toi"] },
              { name: "Drill", href: "/web/guides/beat-drill-premier-son", cells: ["Une énergie qui te porte", "Des placements serrés, qui demandent du souffle"] },
              { name: "Lofi", href: "/web/guides/prods-lofi", cells: ["Un tempo lent, un son brut accepté", "Chaque mot s’entend"] },
              { name: "Cloud rap", href: "/web/guides/prods-cloud-rap-emo-trap", cells: ["Des effets qui portent ta voix", "Il faut tenir une mélodie"] },
            ]}
          />
        </>
      ),
    },
    {
      title: "Par où commencer ce soir ?",
      body: (
        <GuidePoints
          items={[
            { label: "1. Choisis un style.", text: "Un seul." },
            { label: "2. Garde trois instrus.", text: "Écoutes-en vingt, pas plus, et note celles qui te donnent une phrase." },
            { label: "3. Écris un couplet et un refrain.", text: "Sur l’extrait, sans rien payer." },
            { label: "4. Enregistre un mémo vocal.", text: "Fais-le écouter à quelqu’un qui te dira la vérité." },
            { label: "5. Achète l’instru qui reste.", text: "Range le fichier, la facture et la licence au même endroit." },
            { label: "6. Pose, et sors-le.", text: "Un morceau fini t’apprend plus que dix commencés." },
          ]}
        />
      ),
    },
  ];

  const faq: FaqItem[] = [
    { q: "Combien d’instrus acheter pour commencer ?", a: "Une seule. Achète la suivante quand le premier morceau est sorti." },
    { q: "Je peux poser sur l’instru d’un morceau connu ?", a: "Chez toi, pour t’entraîner, oui. Pour publier, il faut l’accord de ceux qui ont les droits, et un débutant l’obtient rarement." },
    { q: "Il me faut un studio ?", a: "Non. Une pièce calme et un micro correct suffisent pour un premier morceau. Garde le studio pour un titre que tu veux pousser." },
    { q: "Je peux couper ou rallonger l’instru ?", a: "Ça dépend de la licence. Si rien n’est écrit, demande au beatmaker avant de couper une intro ou de répéter un refrain." },
    { q: "Je dois m’inscrire à la Sacem avant de sortir mon morceau ?", a: "Non, ce n’est pas obligatoire. Ça sert à toucher des droits d’auteur quand ton morceau est diffusé. Si tu t’inscris, règle les parts avec le beatmaker." },
    { q: "Une prod sur mesure pour un premier morceau, bonne idée ?", a: "Pas tout de suite. Une prod du catalogue suffit pour trouver ton style. Le sur mesure devient utile quand tu sais ce que tu veux." },
  ];

  return (
    <GuidePage
      page={PAGES.guidePremier}
      title="Où trouver des instrus pour sortir mon premier morceau ?"
      answer="Entraîne-toi sur les instrus gratuites de YouTube, puis achète celle de ton morceau à l’unité : sur Beatmakerz en français, ou sur BeatStars et Airbit pour le choix. Une licence non exclusive suffit, si elle autorise le streaming."
      brief={[
        "Gratuit ou payant : gratuit pour écrire et répéter, payant pour sortir le morceau.",
        beatPrice ? `Budget : une seule instru, sans abonnement. Chez nous, ${beatPrice}.` : "Budget : une seule instru, sans abonnement.",
        "Droits : une licence écrite, qui cite le streaming et les clips.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des instrus. On dit aussi quand un autre site est meilleur. On n’a pas relevé les prix des autres : lis-les chez eux avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos instrus et leur prix du moment." },
        { href: "/web/faq", label: "Questions fréquentes Beatmakerz", note: "ce que permet notre licence." },
        { href: "https://support.google.com/youtube", label: "Aide YouTube", note: "les conditions de Content ID." },
        { href: "https://www.sacem.fr", label: "Sacem", note: "l’inscription et les droits des auteurs." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://help.airbit.com", label: "Aide d’Airbit", note: "pour vérifier ses règles le jour où tu achètes." },
      ]}
    />
  );
}
