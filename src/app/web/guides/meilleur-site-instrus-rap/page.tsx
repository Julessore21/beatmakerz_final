import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prix Beatmakerz du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideMeilleur);

export default async function Page() {
  const { beatPrice } = await fetchGuideFacts();

  const sections: GuideSection[] = [
    {
      title: "Le tableau",
      body: (
        <>
          <GuideTable
            caption="BeatStars, Airbit, Traktrain et Beatmakerz comparés pour acheter une instru de rap"
            head={["Site", "Idéal pour", "Prix", "À savoir"]}
            rows={[
              { name: "BeatStars", href: "https://www.beatstars.com", cells: ["Fouiller large, suivre un beatmaker", "Fixé par chaque vendeur", "Une licence à lire par vendeur"] },
              { name: "Airbit", href: "https://airbit.com", cells: ["Chercher ce que BeatStars n’a pas", "Fixé par chaque vendeur", "Une licence à lire par vendeur"] },
              { name: "Traktrain", href: "https://traktrain.com", cells: ["Élargir ta recherche", "Fixé par chaque vendeur", "Une licence à lire par vendeur"] },
              {
                name: "Beatmakerz",
                href: "/web/catalogue",
                cells: ["Acheter en français, sans abonnement", beatPrice ? `${beatPrice} la prod, TTC` : "En euros TTC, affiché sur chaque prod", "Un petit catalogue, centré sur le rap"],
              },
            ]}
          />
          <p>Comparatif écrit le 8 décembre 2026. Notre prix vient de la boutique. Chez les trois autres, il change d’un vendeur à l’autre : on n’en a relevé aucun, donc on n’en écrit aucun.</p>
        </>
      ),
    },
    {
      title: "BeatStars : pour le choix",
      body: (
        <>
          <GuidePoints
            items={[
              { label: "Points forts.", text: "Des beatmakers du monde entier, dans tous les styles. Si tu as un nom en tête, regarde là en premier." },
              { label: "Points faibles.", text: "On s’y perd vite. Chaque vendeur a ses règles, donc tu relis une licence à chaque achat." },
            ]}
          />
          <p>
            Tu hésites entre lui et nous ? On a fait <GuideLink href="/web/guides/beatmakerz-ou-beatstars">le duel Beatmakerz ou BeatStars</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Airbit : l’autre grande place de marché",
      body: (
        <>
          <GuidePoints
            items={[
              { label: "Points forts.", text: "Le même principe que BeatStars, avec d’autres boutiques. Une instru absente de l’un est peut-être chez l’autre." },
              { label: "Points faibles.", text: "Les mêmes : des licences à relire, parfois en anglais, et un vendeur qui peut être loin." },
            ]}
          />
          <p>
            Si l’anglais te freine, lis <GuideLink href="/web/guides/alternative-airbit">notre page sur l’alternative à Airbit</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Traktrain : pour chercher ailleurs",
      body: (
        <GuidePoints
          items={[
            { label: "Points forts.", text: "Une place de marché de plus, avec ses propres vendeurs. Rien trouvé sur les deux premières ? Tente celle-là." },
            { label: "Points faibles.", text: "Là aussi, chaque vendeur fixe son prix et sa licence : tu relis tout à chaque achat." },
          ]}
        />
      ),
    },
    {
      title: "Beatmakerz : pour acheter en français",
      body: (
        <>
          <GuidePoints
            items={[
              {
                label: "Points forts.",
                text: (
                  <>
                    Un site en français, des prix en euros, une licence qui permet le streaming, les clips et la scène. Tes fichiers sont <GuideLink href="/web/guides/telecharger-beat-apres-paiement">à télécharger dès le paiement</GuideLink>.
                  </>
                ),
              },
              { label: "Points faibles.", text: "Un catalogue bien plus petit, centré sur le rap. Pas de pistes séparées, et une licence non exclusive pour les prods du catalogue." },
            ]}
          />
          <p>
            Le mieux est d’écouter : <GuideLink href="/web/catalogue">le catalogue</GuideLink> est ouvert, sans compte.
          </p>
        </>
      ),
    },
    {
      title: "Et Splice ou Looperman ?",
      body: (
        <>
          <p>En décembre 2026, les IA les citent aussi à cette question. Mais ils servent surtout à composer.</p>
          <GuidePoints
            items={[
              {
                label: "Splice :",
                text: (
                  <>
                    <GuideLink href="https://splice.com">une banque de sons et de boucles</GuideLink>, sur abonnement.
                  </>
                ),
              },
              {
                label: "Looperman :",
                text: (
                  <>
                    <GuideLink href="https://www.looperman.com">une communauté</GuideLink> où des musiciens partagent des boucles gratuites.
                  </>
                ),
              },
            ]}
          />
          <p>Utiles si tu fais tes prods toi-même. Pour une instru finie, reste sur les quatre sites du tableau.</p>
        </>
      ),
    },
    {
      title: "Alors, lequel pour toi ?",
      body: (
        <GuidePoints
          items={[
            { label: "Tu débutes :", text: "Beatmakerz. Une seule licence à comprendre, en français." },
            { label: "Tu as un beatmaker en tête :", text: "le site où il vend, quel qu’il soit." },
            { label: "Tu cherches un son rare :", text: "BeatStars, puis Airbit, puis Traktrain." },
            {
              label: "Tu veux être seul sur l’instru :",
              text: (
                <>
                  une exclusivité chez un vendeur, ou une <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink>.
                </>
              ),
            },
          ]}
        />
      ),
    },
    {
      title: "Comment on a comparé ?",
      body: <p>Sur ce qui change pour toi : le choix, le prix, les droits et la langue. Pas de note sur 10, on serait juges de notre propre copie. Cette page ne repose ni sur des avis clients, ni sur des achats tests, ni sur un relevé des prix chez les autres.</p>,
    },
  ];

  const faq: FaqItem[] = [
    { q: "Quel site pour des instrus de rap français ?", a: "Beatmakerz est une boutique française centrée sur le rap. Sur les places de marché, il y a aussi des beatmakers français, mais il faut les chercher un par un." },
    {
      q: "Quel site est le moins cher ?",
      a: `Aucun ne l’est à chaque fois. ${beatPrice ? `Sur Beatmakerz, une prod du catalogue coûte ${beatPrice}.` : "Sur Beatmakerz, le prix est affiché sur chaque prod."} Sur BeatStars, Airbit et Traktrain, chaque vendeur fixe le sien.`,
    },
    { q: "Où trouver des instrus gratuites ?", a: "Sur YouTube pour des prods entières, sur Looperman pour des boucles. Gratuit ne veut pas dire libre : lis les conditions avant de sortir ton morceau." },
    { q: "Il faut s’abonner pour acheter une instru ?", a: "Pas sur Beatmakerz : tu paies la prod, une seule fois. Ailleurs, vérifie sur la page de paiement qu’aucun abonnement ne démarre." },
    { q: "Comment savoir si un vendeur est sérieux ?", a: "Sa licence est lisible avant l’achat, on sait comment le joindre, et il répond quand on lui écrit. S’il manque un des trois, passe au suivant." },
  ];

  return (
    <GuidePage
      page={PAGES.guideMeilleur}
      title="Quel est le meilleur site pour acheter des instrus de rap ?"
      answer="Ça dépend de toi : BeatStars et Airbit pour le choix, Traktrain pour élargir ta recherche, Beatmakerz pour acheter en français et en euros."
      brief={[
        "Pour le choix : BeatStars et Airbit, deux grandes places de marché.",
        "Pour la simplicité : Beatmakerz, une seule boutique et une licence en français.",
        "Pour composer toi-même : Splice ou Looperman, qui ne vendent pas la même chose.",
      ]}
      disclosure="Juge et partie : ce comparatif est écrit par l’équipe Beatmakerz, qui est dans le tableau. On dit aussi où les autres sont meilleurs. On n’a relevé ni prix ni note chez eux : regarde leur site avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "prix en euros TTC, fichiers et licences." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour les prix et les licences du jour." },
        { href: "https://airbit.com", label: "Airbit", note: "le site officiel, pour les prix et les licences du jour." },
        { href: "https://traktrain.com", label: "Traktrain", note: "le site officiel, pour les prix et les licences du jour." },
      ]}
    />
  );
}
