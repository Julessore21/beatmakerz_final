import { GuideLink, GuidePage, GuideTable, type GuideSection } from "@/components/GuidePage";
import { GuidePoints } from "@/components/GuidePoints";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Les prix cités viennent de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guidePrix);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guidePrix}
      title="Combien coûte une prod faite sur mesure par un beatmaker ?"
      answer={`${customPrice ? `Sur Beatmakerz, une prod sur mesure coûte ${customPrice}, exclusivité comprise.` : "Sur Beatmakerz, une prod sur mesure a un prix fixe, affiché avant de payer, exclusivité comprise."} Ailleurs, chaque beatmaker fixe son tarif : il monte avec l’exclusivité, les retouches, les fichiers et l’urgence.`}
      brief={[
        customPrice ? `Le prix Beatmakerz : ${customPrice}, pour une prod exclusive avec son contrat de cession.` : "Le prix Beatmakerz : fixe, pour une prod exclusive avec son contrat de cession.",
        "Ce qui fait monter un prix : l’exclusivité d’abord, puis le temps passé.",
        "Pour comparer : envoie le même message à trois beatmakers et demande un prix tout compris.",
      ]}
      disclosure="Guide écrit par l’équipe Beatmakerz, qui vend des prods sur mesure. On donne nos prix ; on n’a pas relevé ceux des autres, donc on ne publie pas de fourchette."
      published="2026-12-08"
      sections={sections(beatPrice, customPrice)}
      faq={faq}
      sources={[
        { href: "/web/prodsurmesure", label: "Prod sur mesure Beatmakerz", note: "le prix et ce qu’il comprend." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "les prix TTC, le paiement et les licences." },
        { href: "/web/retractation", label: "Droit de rétractation Beatmakerz", note: "le cas d’une prod sur mesure déjà lancée." },
        { href: "https://www.sacem.fr", label: "Sacem", note: "les droits des auteurs et des compositeurs." },
      ]}
    />
  );
}

const sections = (beatPrice: string | null, customPrice: string | null): GuideSection[] => [
  {
    title: "Nos prix",
    body: (
      <>
        <GuideTable
          caption="Prix d’une prod Beatmakerz : catalogue ou sur mesure"
          head={["La prod", "Prix TTC", "Droits", "Livraison"]}
          rows={[
            { name: "Sur mesure", href: "/web/prodsurmesure", cells: [customPrice ?? "Affiché sur la page de commande", "Exclusive : vendue qu’à toi, contrat de cession fourni", "Par mail"] },
            { name: "Du catalogue", href: "/web/catalogue", cells: [beatPrice ?? "Affiché sur chaque fiche", "Non exclusive : d’autres artistes peuvent l’acheter", "Dès le paiement, dans ton compte"] },
          ]}
        />
        <p>Ces prix viennent directement de la boutique. Il n’y a pas d’abonnement : tu paies ta prod, c’est tout.</p>
      </>
    ),
  },
  {
    title: "Qu’est-ce qui fait monter le prix ?",
    body: (
      <GuideTable
        caption="Ce qui fait monter le prix d’une prod sur mesure"
        head={["Ce qui compte", "Pourquoi ça monte", "Pour payer moins"]}
        rows={[
          { name: "L’exclusivité", cells: ["Le beatmaker ne pourra plus vendre la prod", "Prends une licence simple"] },
          { name: "Les retouches", cells: ["Chaque nouvelle version prend du temps", "Envoie un message clair dès le départ"] },
          { name: "L’urgence", cells: ["Ta prod passe devant les autres", "Commande avant de fixer ta date de sortie"] },
          { name: "Les pistes séparées", cells: ["Chaque son part dans son propre fichier", "Demande-les si ton ingé son en a besoin"] },
          { name: "De vrais musiciens", cells: ["Une guitare ou une voix jouée se paie en plus", "Reste sur des sons de logiciel"] },
          { name: "Le nom du beatmaker", cells: ["Beaucoup de demandes, peu de temps", "Écoute ceux qui débutent"] },
        ]}
      />
    ),
  },
  {
    title: "Et chez les autres ?",
    body: (
      <>
        <p>Beaucoup de beatmakers n’affichent pas leur prix : ils le donnent après avoir lu ton projet. Une fourchette trouvée en ligne ne te dira pas ce que toi, tu vas payer.</p>
        <p>
          Le plus sûr : envoie le même message à trois beatmakers, et compare leurs réponses. Le <GuideLink href="/web/guides/decrire-sa-prod">message type</GuideLink> est prêt à copier, et on compare les sites dans <GuideLink href="/web/guides/commander-prod-sur-mesure">où commander une prod sur mesure</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Un prix, un pourcentage, ou les deux ?",
    body: (
      <>
        <GuidePoints
          items={[
            { lead: "Le prix fixe.", text: "Tu connais le montant avant de commander. C’est le cas sur Beatmakerz." },
            { lead: "Le pourcentage.", text: "Tu paies peu ou rien au départ, et le beatmaker touche une part de ce que rapporte le morceau." },
            { lead: "Les deux.", text: "Un prix d’abord, une part ensuite. Fais écrire sur quoi elle se calcule : streams, ventes, concerts." },
          ]}
        />
        <p>La Sacem, c’est encore autre chose. Un beatmaker membre touche ses droits de compositeur quand le morceau est diffusé, en plus du prix de la prod. Mettez-vous d’accord sur les parts avant de déclarer le morceau.</p>
      </>
    ),
  },
  {
    title: "Quoi demander avant de payer ?",
    body: (
      <>
        <p>Deux prix ne se comparent que s’ils comprennent la même chose. Pose ces cinq questions :</p>
        <GuidePoints
          items={[
            { lead: "« C’est tout compris ? »", text: "TTC, avec les fichiers et les droits." },
            { lead: "« C’est exclusif ? »", text: "Si c’est une option, demande son prix tout de suite." },
            { lead: "« Combien de retouches ? »", text: "Et combien coûte la suivante." },
            { lead: "« Je paie quand ? »", text: "Tout au départ, ou une partie à la livraison." },
            { lead: "« Et si j’annule ? »", text: "Une prod déjà commencée se rembourse rarement." },
          ]}
        />
      </>
    ),
  },
  {
    title: "As-tu vraiment besoin de sur mesure ?",
    body: (
      <p>
        Pour un freestyle ou un premier son, une prod du <GuideLink href="/web/catalogue">catalogue</GuideLink> peut suffire : la licence permet déjà le streaming, les clips et la scène. Garde le sur mesure pour le morceau que tu veux être seul à avoir.
      </p>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Le prix comprend l’exclusivité ?", a: "Sur Beatmakerz, oui : une prod sur mesure n’est vendue qu’à toi, et le contrat de cession est fourni. Ailleurs, c’est parfois une option payante." },
  { q: "Je paie quand ?", a: "Sur Beatmakerz, à la commande, par carte, avec Stripe. Ton brief part avec le paiement." },
  { q: "Il faut un abonnement ?", a: "Non. Sur Beatmakerz, tu paies ta prod à l’unité." },
  { q: "Pourquoi une prod du catalogue coûte moins cher ?", a: "Parce qu’elle est vendue à plusieurs artistes. Une prod sur mesure est composée pour toi seul." },
  { q: "Le mixage de ma voix est compris ?", a: "Non, pas sur Beatmakerz : tu reçois l’instrumentale. L’enregistrement et le mixage de ta voix se font à part." },
  { q: "Je peux être remboursé ?", a: "Sur Beatmakerz, le droit de rétractation ne s’applique plus quand ta prod sur mesure est lancée. Pose tes questions avant de payer." },
];
