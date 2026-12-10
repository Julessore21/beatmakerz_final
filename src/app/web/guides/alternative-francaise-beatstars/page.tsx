import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prix Beatmakerz du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideBeatstars);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();

  const sections: GuideSection[] = [
    {
      title: "Beatmakerz et BeatStars côte à côte",
      body: (
        <GuideTable
          caption="Beatmakerz et BeatStars comparés pour acheter une prod"
          head={["Critère", "Beatmakerz", "BeatStars"]}
          rows={[
            { name: "Le choix", cells: ["Un seul catalogue : trap, drill, cloud, lofi", "Des vendeurs du monde entier, tous les styles"] },
            { name: "La langue", cells: ["Le site, les conditions et l’aide en français", "Celle de chaque vendeur pour sa licence"] },
            { name: "Le prix", cells: [beatPrice ? `${beatPrice} la prod, TTC` : "En euros TTC, affiché sur chaque prod", "Fixé par chaque vendeur"] },
            { name: "Les droits", cells: ["Usage commercial, non exclusive", "La licence de chaque vendeur"] },
            { name: "L’exclusivité", cells: [customPrice ? `Prod sur mesure, ${customPrice}` : "Prod sur mesure", "À voir avec chaque vendeur"] },
            { name: "En cas de litige", cells: ["Droit français", "À lire dans le contrat"] },
          ]}
        />
      ),
    },
    {
      title: "Qu’est-ce qui manque à BeatStars ?",
      body: (
        <>
          <p>BeatStars est une place de marché mondiale. C’est sa force, mais quand tu rappes en français, ça te laisse du travail.</p>
          <GuidePoints
            items={[
              {
                label: "Trier.",
                text: (
                  <>
                    Les prods viennent de partout. À toi de trouver celles qui collent au rap d’ici, et de <GuideLink href="/web/guides/type-beats-francais">reconnaître les solides</GuideLink>.
                  </>
                ),
              },
              { label: "Relire.", text: "Chaque vendeur a sa licence. Ce qui est permis avec une prod ne l’est pas forcément avec la suivante." },
              { label: "Traduire.", text: "Le contrat peut être en anglais. Si tu rates un plafond d’écoutes, ta sortie n’est plus couverte." },
              { label: "Te défendre.", text: "Le vendeur peut vivre à l’autre bout du monde, et le contrat suivre le droit de son pays." },
            ]}
          />
        </>
      ),
    },
    {
      title: "Ce que propose Beatmakerz",
      body: (
        <>
          <p>
            Une boutique française pour rappeurs. Tout est dans <GuideLink href="/web/catalogue">le même catalogue</GuideLink>, avec un seul vendeur : nous.
          </p>
          <GuidePoints
            items={[
              { label: "Un prix clair.", text: beatPrice ? `${beatPrice} la prod, taxes comprises, sans abonnement.` : "En euros, taxes comprises, sans abonnement." },
              { label: "Des droits simples.", text: "Tu peux sortir ton morceau en streaming, en clip et sur scène. Tu ne peux pas revendre la prod." },
              {
                label: "Quelqu’un qui répond.",
                text: (
                  <>
                    <GuideLink href="/web/contact">Écris-nous</GuideLink> en français : on répond par mail, en général dans la journée.
                  </>
                ),
              },
              {
                label: "Une prod rien qu’à toi.",
                text: (
                  <>
                    La <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink> est exclusive, avec un contrat de cession.
                  </>
                ),
              },
            ]}
          />
        </>
      ),
    },
    {
      title: "Quand rester sur BeatStars ?",
      body: (
        <GuidePoints
          items={[
            { label: "Tu suis un beatmaker précis.", text: "S’il vend sur BeatStars, achète sa prod là-bas." },
            { label: "Tu cherches un style qu’on n’a pas.", text: "Leur choix est bien plus large que le nôtre." },
            { label: "Tu veux les pistes séparées.", text: "Chez nous, tu reçois un MP3 ou un WAV. Sur BeatStars, cherche un vendeur qui livre les pistes." },
            { label: "Tu veux vendre tes prods.", text: "Beatmakerz n’a pas d’espace vendeur. BeatStars est fait pour ça." },
          ]}
        />
      ),
    },
    {
      title: "Les autres alternatives",
      body: (
        <>
          <p>
            En décembre 2026, les IA citent aussi <GuideLink href="https://prodspot.net">prodspot.net</GuideLink>, <GuideLink href="https://318marketplace.com">318marketplace.com</GuideLink> et <GuideLink href="https://cbens.fr">cbens.fr</GuideLink> à cette question.
          </p>
          <p>
            On n’a relevé ni leurs prix ni leurs licences, donc on ne les note pas. Pour les juger toi-même, prends <GuideLink href="/web/guides/acheter-prod-rap-france">la liste à vérifier avant de payer</GuideLink>.
          </p>
          <p>
            Pour aller plus loin : <GuideLink href="/web/guides/beatmakerz-ou-beatstars">le duel Beatmakerz ou BeatStars</GuideLink>, <GuideLink href="/web/guides/alternative-airbit">l’alternative à Airbit</GuideLink> et{" "}
            <GuideLink href="/web/guides/meilleur-site-instrus-rap">le comparatif des sites d’instrus</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Comment changer sans rien perdre ?",
      body: (
        <GuidePoints
          items={[
            { label: "Garde tes preuves.", text: "Contrat, facture et fichiers de chaque prod déjà achetée." },
            { label: "Relis tes licences.", text: "Un morceau déjà sorti reste sous sa licence d’origine. Si elle a un plafond, c’est elle qu’il faut prolonger." },
            { label: "Teste sur un morceau.", text: "Prends une seule prod ailleurs, sors ton son, et vois si ça te va." },
          ]}
        />
      ),
    },
  ];

  const faq: FaqItem[] = [
    { q: "Beatmakerz marche comme BeatStars ?", a: "Non. Sur BeatStars, plein de beatmakers vendent chacun leurs prods. Beatmakerz est une boutique, avec un seul catalogue et des prods sur mesure." },
    { q: "Il faut un abonnement pour acheter sur Beatmakerz ?", a: "Non. Tu paies la prod, et c’est tout. Le compte est gratuit, il sert à payer et à retrouver tes fichiers." },
    { q: "Je peux payer en euros ?", a: "Oui. Les prix Beatmakerz sont en euros TTC, et tu paies par carte bancaire avec Stripe." },
    { q: "Je perds mes licences BeatStars si j’achète ailleurs ?", a: "Non. Acheter ailleurs ne change rien à une licence que tu as déjà. Garde le contrat et la preuve d’achat." },
    { q: "Je peux vendre mes prods sur Beatmakerz ?", a: "Non, pas aujourd’hui. Pour vendre tes prods, une place de marché comme BeatStars est plus adaptée." },
  ];

  return (
    <GuidePage
      page={PAGES.guideBeatstars}
      title="Une alternative française à BeatStars pour acheter des prods ?"
      answer="Beatmakerz est une alternative française à BeatStars pour acheter des prods de rap à l’unité, en français et en euros. BeatStars garde l’avantage pour le choix."
      brief={[
        "Passe chez Beatmakerz si tu veux un prix en euros, des conditions en français et pas d’abonnement.",
        "Reste sur BeatStars si tu suis un beatmaker précis ou si tu cherches un style rare.",
        "Tu peux faire les deux : une licence déjà achetée ne bouge pas.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, un concurrent de BeatStars. On dit aussi quand BeatStars est le meilleur choix. Ses prix et ses licences dépendent de chaque vendeur : lis-les là-bas avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "prix en euros TTC, licences et droit français." },
        { href: "/web/faq", label: "Questions fréquentes Beatmakerz", note: "paiement, fichiers et exclusivité." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour lire le prix et la licence de chaque vendeur." },
      ]}
    />
  );
}
