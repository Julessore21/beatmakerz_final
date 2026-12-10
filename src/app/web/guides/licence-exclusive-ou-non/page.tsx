import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Les prix cités viennent de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideExclusive);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guideExclusive}
      title="Licence exclusive ou non exclusive pour une prod : quelle différence ?"
      answer="Avec une licence non exclusive, tu peux sortir ton morceau, mais d’autres artistes peuvent acheter la même prod. Avec une licence exclusive, la prod n’est plus vendue à personne après toi."
      brief={[
        "Non exclusive : moins chère, mais partagée. Elle suffit pour sortir un morceau si elle permet l’usage commercial.",
        "Exclusive : plus chère, mais la prod quitte la vente. Garde-la pour un morceau important.",
        "Dans les deux cas, le beatmaker reste l’auteur de la prod, et c’est ton contrat qui fait foi.",
      ]}
      disclosure="Guide écrit par l’équipe Beatmakerz, qui vend les deux. Le tableau montre nos licences ; ailleurs, lis celle du vendeur. Ce guide ne remplace pas l’avis d’un juriste."
      published="2026-12-08"
      sections={sections(beatPrice, customPrice)}
      faq={faq}
      sources={[
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "l’article 9, sur les deux licences." },
        { href: "/web/prodsurmesure", label: "Prod sur mesure Beatmakerz", note: "ce que comprend l’exclusivité." },
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "les articles L121-1 (droit d’être nommé), L131-2 et L131-3 (cession par écrit)." },
        { href: "https://support.google.com/youtube", label: "Aide YouTube", note: "les conditions de Content ID." },
      ]}
    />
  );
}

const sections = (beatPrice: string | null, customPrice: string | null): GuideSection[] => [
  {
    title: "Le tableau des droits",
    body: (
      <>
        <GuideTable
          caption="Licence non exclusive et licence exclusive : les droits chez Beatmakerz"
          head={["Le droit", "Non exclusive", "Exclusive"]}
          rows={[
            { name: "Sortir ton morceau en streaming", cells: ["Oui", "Oui"] },
            { name: "Tourner un clip, jouer sur scène", cells: ["Oui", "Oui"] },
            { name: "Retirer la prod de la vente", cells: ["Non", "Oui"] },
            { name: "Revendre la prod", cells: ["Non", "Non"] },
            { name: "Contrat de cession", cells: ["Non, une licence", "Oui, avec une prod sur mesure"] },
            { name: "Prix", cells: [beatPrice ? `${beatPrice} la prod` : "Affiché sur chaque prod", customPrice ? `${customPrice} pour une prod sur mesure` : "Affiché sur la page sur mesure"] },
          ]}
        />
        <p>Ce sont nos licences. Chez un autre vendeur, les mêmes mots peuvent cacher d’autres règles : une non exclusive peut s’arrêter à un nombre d’écoutes ou à une date.</p>
      </>
    ),
  },
  {
    title: "Que permet une non exclusive ?",
    body: (
      <>
        <p>Tu achètes le droit d’utiliser la prod, et le beatmaker la garde en vente.</p>
        <GuidePoints
          items={[
            { label: "Le plus.", text: "Tu paies moins cher, et tu peux poser tout de suite." },
            { label: "Le moins.", text: "Un autre rappeur peut sortir un morceau sur la même prod, même le jour de ta sortie." },
            { label: "À vérifier.", text: "L’usage commercial, les plafonds et la durée. Si ce n’est pas écrit, demande." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Que change une exclusive ?",
    body: (
      <>
        <p>La prod quitte la vente : après toi, plus personne ne peut l’acheter. Mais le mot ne règle pas tout.</p>
        <GuidePoints
          items={[
            { label: "Les ventes d’avant restent.", text: "En général, ceux qui ont déjà une licence la gardent. Demande combien de fois la prod a été vendue." },
            { label: "Tu ne deviens pas l’auteur.", text: "Le beatmaker garde le droit d’être nommé (article L121-1 du Code de la propriété intellectuelle)." },
            { label: "Ça s’écrit.", text: "Le contrat nomme chaque droit cédé, pour quel usage, où et combien de temps (articles L131-2 et L131-3)." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Laquelle prendre ?",
    body: (
      <GuideTable
        caption="Quelle licence prendre selon ton projet"
        head={["Ton projet", "Prends", "Pourquoi"]}
        rows={[
          { name: "Un freestyle, un premier son", cells: ["Non exclusive", "Tu testes sans gros budget"] },
          { name: "Une mixtape, un EP", cells: ["Non exclusive", "Garde ton budget pour le titre que tu mets en avant"] },
          { name: "Un single avec clip et promo", cells: ["Exclusive", "Tu ne veux pas entendre ta prod ailleurs pendant ta promo"] },
          { name: "Un album avec un label", cells: ["Exclusive, le plus souvent", "Demande au label ce qu’il exige avant d’acheter"] },
          { name: "Une pub, un film", cells: ["Demande d’abord", "Cet usage doit être écrit dans ton contrat"] },
        ]}
      />
    ),
  },
  {
    title: "Peut-on passer de l’une à l’autre ?",
    body: (
      <>
        <p>Oui, tant que la prod est encore en vente. Tu prends une non exclusive, tu sors ton morceau, et s’il marche, tu demandes l’exclusivité au beatmaker.</p>
        <p>Le risque : quelqu’un peut la prendre avant toi. Avant d’acheter, vérifie que ta licence reste valable dans ce cas.</p>
      </>
    ),
  },
  {
    title: "Et sur YouTube ?",
    body: (
      <>
        <p>Content ID est l’outil de YouTube qui repère les sons protégés. Il est réservé à ceux qui ont des droits exclusifs.</p>
        <p>Avec une prod non exclusive, n’y inscris pas ton morceau : l’outil peut reconnaître la prod chez les autres acheteurs et bloquer leurs vidéos. Beaucoup de distributeurs proposent l’option : laisse-la décochée.</p>
      </>
    ),
  },
  {
    title: "Chez Beatmakerz",
    body: (
      <>
        <GuidePoints
          items={[
            { label: "Non exclusive :", text: <>toutes les prods du <GuideLink href="/web/catalogue">catalogue</GuideLink>.</> },
            { label: "Exclusive, composée pour toi :", text: <>la <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink>, avec un contrat de cession.</> },
            { label: "Exclusive, sur une prod déjà en ligne :", text: <><GuideLink href="/web/contact">écris-nous</GuideLink> avec le nom de la prod.</> },
          ]}
        />
        <p>
          Pour le budget, lis <GuideLink href="/web/guides/prix-licence-prod">combien coûte une licence</GuideLink>. Pour la suite, lis <GuideLink href="/web/guides/sortir-instru-spotify">comment sortir ton morceau sur Spotify</GuideLink>.
        </p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "C’est quoi, une licence de prod ?", a: "Le contrat qui dit ce que tu peux faire de la prod : où sortir ton morceau, pendant combien de temps, et si d’autres peuvent l’utiliser." },
  { q: "Je peux gagner de l’argent avec une licence non exclusive ?", a: "Oui, si elle permet l’usage commercial. Celle de Beatmakerz le permet : streaming, clips, scène." },
  { q: "Un autre rappeur a sorti un morceau sur ma prod, je fais quoi ?", a: "Si ta licence n’est pas exclusive, il a pu en acheter une aussi : il a le même droit que toi. Si elle est exclusive, envoie ton contrat au vendeur et demande-lui quand l’autre a acheté la sienne." },
  { q: "Si quelqu’un achète l’exclusivité, je perds ma licence ?", a: "En général, non : une licence déjà achetée reste valable, dans les limites qu’elle fixe. Vérifie que la tienne ne dit pas le contraire." },
  { q: "Avec une exclusive, je peux revendre la prod ?", a: "Pas sur Beatmakerz : la revente de la prod est interdite avec les deux licences. Tu vends ton morceau, pas l’instru seule." },
  { q: "Une prod sur mesure est toujours exclusive ?", a: "Sur Beatmakerz, oui : elle n’est vendue qu’à toi. Ailleurs, c’est parfois une option : demande avant de payer." },
];
