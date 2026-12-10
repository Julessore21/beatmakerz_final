import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts, fetchStyleFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prods et les prix du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideTrap);

export default async function Page() {
  const [{ beatPrice }, trap] = await Promise.all([fetchGuideFacts(), fetchStyleFacts(/^trap$/i)]);

  const sections: GuideSection[] = [
    {
      title: "Le vrai coût, site par site",
      body: (
        <>
          <GuideTable
            caption="Ce que coûte vraiment une prod trap, site par site"
            head={["Où", "Ce que tu paies", "Ce qui peut s’ajouter"]}
            rows={[
              { name: "Beatmakerz", href: trap.href, cells: [beatPrice ? `${beatPrice} la prod, TTC` : "Le prix affiché sur la fiche, TTC", "Rien : MP3 et WAV au même prix, pas d’abonnement"] },
              { name: "BeatStars", href: "https://www.beatstars.com", cells: ["La licence, au prix du vendeur", "Une licence plus chère pour le WAV, ou pour plus d’écoutes"] },
              { name: "Airbit", href: "https://airbit.com", cells: ["La licence, au prix du vendeur", "Pareil : tout dépend de la licence choisie"] },
              { name: "YouTube", href: "https://www.youtube.com/results?search_query=trap+type+beat", cells: ["Rien pour écouter", "La licence du beatmaker, le jour où tu sors le morceau"] },
              { name: "Looperman", href: "https://www.looperman.com", cells: ["Rien : des boucles à télécharger", "Ton temps : c’est à toi de monter la prod"] },
              { name: "Pixabay Music", href: "https://pixabay.com/music/", cells: ["Rien", "Ton temps : beaucoup de musiques pour vidéos, à trier"] },
            ]}
          />
          <p>Notre prix est celui de la boutique en ce moment. Sur BeatStars et Airbit, il change d’une prod à l’autre : tu peux trouver moins cher que chez nous, comme plus cher. Compare le total, juste avant de payer.</p>
        </>
      ),
    },
    ...(trap.rows.length
      ? [
          {
            title: "Des prods trap à écouter",
            body: (
              <>
                <GuideTable caption="Des prods trap du catalogue Beatmakerz" head={["Prod", "Genre", "Tempo", "Prix"]} rows={trap.rows} />
                <p>
                  L’extrait est sur chaque fiche. Pour la suite, ouvre <GuideLink href={trap.href}>la trap du catalogue</GuideLink>.
                </p>
              </>
            ),
          },
        ]
      : []),
    {
      title: "Et les abonnements ?",
      body: (
        <>
          <p>Certains sites et certains beatmakers te donnent plusieurs prods contre un paiement chaque mois. Divise le prix du mois par le nombre de morceaux que tu sors vraiment, pas que tu commences.</p>
          <p>
            {beatPrice ? `Chez nous, une prod coûte ${beatPrice}. ` : ""}Si l’abonnement te revient plus cher par morceau sorti, reste à l’unité. Et demande ce que deviennent tes sons déjà en ligne quand tu arrêtes de payer. Le calcul complet est dans{" "}
            <GuideLink href="/web/guides/abonnement-ou-unite">abonnement ou prods à l’unité</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Les pièges du gratuit",
      body: (
        <GuidePoints
          items={[
            { label: "Payer trop tard.", text: "Ton son marche, tu veux la licence, mais quelqu’un a pris l’exclusivité. Tu peux devoir retirer ton morceau." },
            { label: "Le tag.", text: "La voix qui dit le nom du beatmaker reste sur ton couplet. Pour l’enlever, il faut souvent payer." },
            { label: "Le son abîmé.", text: "Un fichier récupéré sur une vidéo est déjà compressé. Ton mixage part de là." },
            { label: "Les conditions cachées.", text: "Crédit obligatoire, pas de streaming, pas de clip : tout est dans la description, et elle peut changer. Garde une capture." },
          ]}
        />
      ),
    },
    {
      title: "Comment payer moins ?",
      body: (
        <GuidePoints
          items={[
            { label: "Écris d’abord.", text: "Pose sur l’extrait, et achète quand le couplet tient. Une prod jamais utilisée coûte toujours trop cher." },
            { label: "Reste en non exclusive.", text: "Tu partages la prod avec d’autres, et c’est ce qui fait baisser le prix." },
            { label: "Laisse les pistes séparées.", text: "Elles coûtent souvent plus cher. Prends-les seulement si ton ingé son les demande." },
            { label: "Cherche les lots.", text: "Certains vendeurs offrent une prod quand tu en achètes plusieurs. Utile si tu prépares un projet." },
          ]}
        />
      ),
    },
    {
      title: "Pas chère et bonne, ça existe ?",
      body: (
        <>
          <p>Oui. Le prix dépend surtout de la licence et du nom du beatmaker. En trap, trois choses s’entendent tout de suite.</p>
          <GuidePoints
            items={[
              { label: "Les charleys.", text: "Les petites cymbales roulent et varient. Si elles tournent en boucle, ton couplet paraîtra plat." },
              { label: "La 808.", text: "La basse et la grosse caisse frappent ensemble sans se gêner." },
              { label: "L’entrée.", text: "Quelque chose se passe quand la batterie arrive : c’est là que tu attaques." },
            ]}
          />
          <p>
            Tu cherches plus mélodique ? Regarde <GuideLink href="/web/guides/prods-cloud-rap-emo-trap">les prods cloud rap et emo trap</GuideLink>. Plus nerveux ? <GuideLink href="/web/guides/beat-drill-premier-son">Les beats drill</GuideLink>.
          </p>
        </>
      ),
    },
  ];

  const faq: FaqItem[] = [
    {
      q: "Combien coûte une prod trap ?",
      a: `${beatPrice ? `Chez Beatmakerz, ${beatPrice}, sans abonnement.` : "Chez Beatmakerz, le prix est affiché sur chaque fiche, sans abonnement."} Sur BeatStars ou Airbit, chaque vendeur fixe le sien.`,
    },
    { q: "Quel est le site le moins cher ?", a: "Il n’y en a pas un seul : sur les places de marché, chaque vendeur fixe son prix. Compare deux prods avec les mêmes droits, au moment de payer." },
    { q: "Je peux sortir mon son sur une prod gratuite et payer plus tard ?", a: "Seulement si le beatmaker l’accepte par écrit. Sinon, prends la licence avant de sortir le morceau." },
    { q: "Looperman et Pixabay, c’est vraiment gratuit ?", a: "Le téléchargement, oui. Mais lis leurs conditions : vérifie que tu peux poser ta voix dessus et sortir le morceau en streaming." },
    { q: "Pourquoi une prod trap est parfois si peu chère ?", a: "Parce que sa licence n’est pas exclusive : le beatmaker la vend à plusieurs artistes. Ça ne dit rien de sa qualité." },
  ];

  return (
    <GuidePage
      page={PAGES.guideTrap}
      title="Où trouver une prod trap pas chère pour poser ?"
      answer={`Pour un morceau, prends une prod trap à l’unité, sans abonnement : ${beatPrice ? `${beatPrice} sur Beatmakerz` : "sur Beatmakerz"}, ou au prix du vendeur sur BeatStars et Airbit. Le gratuit sert surtout à t’entraîner : lis les droits avant de sortir ton son.`}
      brief={[
        "Un morceau de temps en temps : achète à l’unité, en non exclusive.",
        "Plusieurs morceaux par mois : calcule le prix par morceau sorti avant de t’abonner.",
        "Zéro euro : écris et répète sur du gratuit, mais vérifie les droits avant de publier.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des prods trap. On dit aussi quand un autre site peut être moins cher. On n’a pas relevé les prix des autres, donc on ne les écrit pas."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos prods trap et leur prix du moment." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "prix TTC, fichiers et licence." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://airbit.com", label: "Airbit", note: "le site officiel, pour la même chose." },
        { href: "https://www.looperman.com", label: "Looperman", note: "les boucles et leurs conditions, en anglais." },
        { href: "https://pixabay.com/service/license-summary/", label: "Licence Pixabay", note: "ce que tu as le droit de faire de leurs musiques." },
      ]}
    />
  );
}
