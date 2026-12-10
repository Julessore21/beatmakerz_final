import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { formatPrice } from "@/lib/format";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Les prix cités viennent de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideAbonnement);

/** Les rythmes du calcul : le nombre de prods par an, et le prix par mois sous lequel un abonnement gagne (en mots, si l'API dort). */
const RHYTHMS = [
  { name: "Une prod tous les deux mois", year: 6, month: "la moitié du prix d’une prod" },
  { name: "Une prod par mois", year: 12, month: "le prix d’une prod" },
  { name: "Deux prods par mois", year: 24, month: "le prix de deux prods" },
  { name: "Quatre prods par mois", year: 48, month: "le prix de quatre prods" },
];

export default async function Page() {
  const { beatPrice, beatCents, currency } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guideAbonnement}
      title="Abonnement ou prods à l’unité : fais le bon calcul"
      answer="Divise le prix mensuel de l’abonnement par le prix d’une prod : tu obtiens le nombre de prods à utiliser chaque mois pour le rentabiliser. Si tu en utilises moins, achète à l’unité."
      brief={[
        "À l’unité : tu paies quand tu as un morceau à faire, et rien les autres mois.",
        "Abonnement : il gagne si tu utilises plusieurs prods chaque mois, toute l’année.",
        "Avant de t’abonner, regarde ce que deviennent tes morceaux si tu arrêtes.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend ses prods à l’unité et n’a pas d’abonnement. On dit aussi quand l’abonnement est le meilleur choix. On n’a pas relevé les prix des autres sites, donc on ne les écrit pas."
      published="2026-12-08"
      sections={sections(beatPrice, beatCents, currency)}
      faq={faq}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos prix à l’unité, à jour." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "les prix TTC et les licences." },
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069565/", label: "Code de la consommation", note: "l’article L215-1-1, sur la résiliation en ligne." },
      ]}
    />
  );
}

const sections = (beatPrice: string | null, beatCents: number | null, currency: string): GuideSection[] => [
  {
    title: "Le duel en un tableau",
    body: (
      <GuideTable
        caption="Prods à l’unité et abonnement comparés"
        head={["Critère", "À l’unité", "Abonnement"]}
        rows={[
          { name: "Ce que tu paies", cells: [beatPrice ? `Chaque prod, une fois (${beatPrice} chez nous)` : "Chaque prod, une fois", "La même somme chaque mois, même sans rien sortir"] },
          { name: "Ce que tu as", cells: ["La prod que tu as choisie", "Plusieurs prods, selon la formule"] },
          { name: "Le prix par prod", cells: ["Il ne bouge pas", "Il baisse si tu en utilises beaucoup, il grimpe sinon"] },
          { name: "Si tu arrêtes", cells: ["Tu gardes la licence achetée", "À lire dans le contrat : tes droits peuvent s’arrêter aussi"] },
          { name: "Le risque", cells: ["Payer plus cher si tu sors beaucoup", "Payer des mois pour rien"] },
        ]}
      />
    ),
  },
  {
    title: "Le calcul, selon ton rythme",
    body: (
      <>
        <p>Compte les prods sur lesquelles tu as vraiment posé ces trois derniers mois, pas celles que tu as téléchargées. Divise par trois : c’est ton rythme.</p>
        <GuideTable
          caption="Le coût des prods à l’unité sur un an, et le prix à partir duquel un abonnement gagne"
          head={["Ton rythme", "À l’unité, sur un an", "L’abonnement gagne s’il coûte"]}
          rows={RHYTHMS.map((r) => ({
            name: r.name,
            cells: [
              (beatCents === null ? null : formatPrice(beatCents * r.year, currency)) ?? `${r.year} fois le prix d’une prod`,
              beatCents === null ? `Moins, par mois, que ${r.month}` : `Moins de ${formatPrice(Math.floor((beatCents * r.year) / 12), currency)} par mois`,
            ],
          }))}
        />
        <p>
          {beatCents === null ? "Remplace par le prix des prods que tu achètes." : `C’est calculé avec notre prix le plus bas, ${formatPrice(beatCents, currency)} la prod. Tu achètes ailleurs ? Refais-le avec le prix de là-bas.`} Et vérifie que la formule comprend autant de prods que ton rythme.
        </p>
      </>
    ),
  },
  {
    title: "Choisis l’unité si…",
    body: (
      <GuidePoints
        items={[
          { label: "Tu sors un morceau de temps en temps.", text: "Les mois sans studio ne te coûtent rien." },
          { label: "Tu sais ce que tu cherches.", text: "Tu écoutes, tu trouves la bonne, tu la prends." },
          { label: "Tu veux un budget clair.", text: "Un morceau, un prix. Aucun prélèvement à surveiller." },
          { label: "Tu débutes.", text: "Tu ne connais pas encore ton rythme : teste avec une prod." },
        ]}
      />
    ),
  },
  {
    title: "Choisis l’abonnement si…",
    body: (
      <>
        <GuidePoints
          items={[
            { label: "Tu poses chaque semaine.", text: "À ce rythme, chaque prod peut te revenir moins cher." },
            { label: "Tu prépares une mixtape.", text: "Quelques mois d’abonnement peuvent suffire, si tes droits restent après." },
            { label: "Tu aimes essayer.", text: "Tu peux poser sur dix prods et n’en garder que deux." },
            { label: "Le catalogue te plaît vraiment.", text: "Écoute vingt prods avant : si tu n’en retiens que deux, achète ces deux-là." },
          ]}
        />
        <p>Dans ces cas-là, un site avec abonnement te conviendra mieux que nous.</p>
      </>
    ),
  },
  {
    title: "Que lire avant de t’abonner ?",
    body: (
      <>
        <GuidePoints
          items={[
            { label: "La fin.", text: "Ton morceau déjà sorti a-t-il le droit de rester en ligne ? C’est la ligne la plus importante." },
            { label: "Les prods non utilisées.", text: "Passent-elles au mois suivant, ou sont-elles perdues ?" },
            { label: "L’engagement.", text: "Un prix par mois peut t’engager pour un an." },
            { label: "Les droits.", text: "Streaming, clips, scène : vérifie que ta formule les comprend." },
            { label: "Le prix d’après.", text: "Le premier mois est parfois en promo. Regarde le suivant." },
          ]}
        />
        <p>En France, si tu t’abonnes en ligne comme particulier, tu dois aussi pouvoir résilier en ligne (article L215-1-1 du Code de la consommation).</p>
      </>
    ),
  },
  {
    title: "Et chez Beatmakerz ?",
    body: (
      <>
        <p>
          Pas d’abonnement : tu choisis une prod du <GuideLink href="/web/catalogue">catalogue</GuideLink>{beatPrice ? `, tu la paies ${beatPrice}` : ", tu la paies"}, et tu la télécharges tout de suite. La licence permet le streaming, les clips et la scène.
        </p>
        <p>
          Pour aller plus loin, lis <GuideLink href="/web/guides/prix-licence-prod">combien coûte une licence</GuideLink> et <GuideLink href="/web/guides/prod-royalty-free">ce que veut dire royalty free</GuideLink>.
        </p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "À partir de combien de prods un abonnement est rentable ?", a: "Divise son prix par mois par le prix d’une prod à l’unité. Si tu utilises plus de prods que ce résultat chaque mois, il est rentable." },
  { q: "Beatmakerz propose un abonnement ?", a: "Non. Tu achètes chaque prod à l’unité, sans engagement." },
  { q: "Je garde mes prods si j’arrête l’abonnement ?", a: "Ça dépend du contrat. Certains te laissent les droits des morceaux déjà sortis, d’autres non. Demande une réponse écrite avant de t’abonner." },
  { q: "Avec un abonnement, les prods sont exclusives ?", a: "En général, non : tous les abonnés choisissent dans le même catalogue. Pour être seul sur une prod, il faut une licence exclusive ou du sur mesure." },
  { q: "Je peux mélanger les deux ?", a: "Oui. Par exemple, un abonnement pour t’entraîner et préparer tes maquettes, et une prod à l’unité pour le morceau que tu sors." },
];
