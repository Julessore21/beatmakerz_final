import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Les prix cités viennent de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guidePrixLicence);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guidePrixLicence}
      title="Combien coûte une licence de prod de rap ?"
      answer={`${beatPrice ? `Chez Beatmakerz, la licence d’une prod de rap coûte ${beatPrice}, sans abonnement.` : "Chez Beatmakerz, le prix de la licence est affiché sur chaque prod, sans abonnement."} Ailleurs, chaque vendeur fixe le sien : il monte avec l’exclusivité, les fichiers et le nombre d’écoutes permis.`}
      brief={[
        beatPrice ? `Non exclusive, chez nous : ${beatPrice} la prod, pour le streaming, les clips et la scène.` : "Non exclusive, chez nous : le prix est sur chaque prod, pour le streaming, les clips et la scène.",
        customPrice ? `Exclusive, composée pour toi : ${customPrice}, contrat de cession compris.` : "Exclusive, composée pour toi : le prix est sur la page sur mesure, contrat de cession compris.",
        "Pour comparer deux sites, lis ce que la licence permet avant de regarder le prix.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des licences. Nos prix viennent de la boutique. On n’a pas relevé ceux des autres sites, donc on ne les écrit pas."
      published="2026-12-08"
      sections={sections(beatPrice, customPrice)}
      faq={faq(customPrice)}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "le prix de chaque prod, à jour." },
        { href: "/web/prodsurmesure", label: "Prod sur mesure Beatmakerz", note: "le prix d’une exclusive et ce qu’il comprend." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "les prix TTC et les licences." },
      ]}
    />
  );
}

const sections = (beatPrice: string | null, customPrice: string | null): GuideSection[] => [
  {
    title: "Nos prix, et ce qu’ils permettent",
    body: (
      <>
        <GuideTable
          caption="Prix des licences Beatmakerz et ce qu’elles autorisent"
          head={["La licence", "Prix TTC", "Ce qu’elle permet", "La limite"]}
          rows={[
            { name: "Non exclusive", href: "/web/catalogue", cells: [beatPrice ? `${beatPrice} la prod` : "Affiché sur chaque prod", "Streaming, clips, scène", "D’autres artistes peuvent acheter la même prod"] },
            { name: "Exclusive, sur mesure", href: "/web/prodsurmesure", cells: [customPrice ?? "Affiché sur la page", "Être seul sur la prod, contrat de cession fourni", "Il faut le temps de la composer"] },
            { name: "Exclusive, sur une prod du catalogue", href: "/web/contact", cells: ["Sur demande", "La faire retirer de la vente", "Il faut nous écrire avant"] },
          ]}
        />
        <p>Ces prix viennent de la boutique : s’ils changent là-bas, ils changent ici. Revendre la prod reste interdit avec toutes nos licences.</p>
      </>
    ),
  },
  {
    title: "Quelles licences trouve-t-on ailleurs ?",
    body: (
      <>
        <p>Les noms changent d’un vendeur à l’autre. On retrouve souvent ces cinq niveaux, du moins cher au plus cher.</p>
        <GuideTable
          caption="Les licences de prod les plus courantes, de la moins chère à la plus chère"
          head={["La licence", "Ce que tu reçois", "À vérifier"]}
          rows={[
            { name: "MP3, ou Basic", cells: ["Un fichier MP3", "Le nombre d’écoutes permis, et si le clip est compris"] },
            { name: "WAV, ou Premium", cells: ["Un fichier de studio, souvent avec le MP3", "Si le plafond d’écoutes est plus haut"] },
            { name: "Pistes séparées, ou stems", cells: ["Chaque son dans son propre fichier", "Si ton ingé son en a vraiment besoin"] },
            { name: "Illimitée, ou unlimited", cells: ["Plus de plafond d’écoutes", "Illimitée ne veut pas dire exclusive"] },
            { name: "Exclusive", cells: ["La prod n’est plus vendue après toi", "Le contrat, et combien de fois elle a déjà été vendue"] },
          ]}
        />
        <p>Chez nous, c’est plus simple : le MP3 et le WAV d’une prod du catalogue sont au même prix.</p>
      </>
    ),
  },
  {
    title: "Qu’est-ce qui fait monter le prix ?",
    body: (
      <GuidePoints
        items={[
          { label: "L’exclusivité.", text: "Le beatmaker ne pourra plus vendre la prod : tu paies les ventes qu’il perd." },
          { label: "Les plafonds.", text: "Plus la licence permet d’écoutes ou de clips, plus elle coûte." },
          { label: "La durée.", text: "Une licence sans date de fin vaut plus qu’une licence de deux ans." },
          { label: "Les fichiers.", text: "Le WAV et les pistes séparées sont souvent en supplément." },
          { label: "Le nom.", text: "Un beatmaker placé sur un gros morceau peut vendre plus cher." },
        ]}
      />
    ),
  },
  {
    title: "Et sur les autres sites ?",
    body: (
      <>
        <p>
          En décembre 2026, quand on pose la question à une IA, elle cite <GuideLink href="https://help.beatstars.com">l’aide de BeatStars</GuideLink>, <GuideLink href="https://playfm.fr">playfm.fr</GuideLink>,{" "}
          <GuideLink href="https://cbens.fr">cbens.fr</GuideLink>, <GuideLink href="https://payhip.com">payhip.com</GuideLink> et <GuideLink href="https://sfrbeats.com">sfrbeats.com</GuideLink>.
        </p>
        <p>On n’a pas relevé leurs prix, donc on ne les classe pas. Sur une place de marché comme BeatStars, chaque vendeur fixe le sien : il n’y a pas de prix unique.</p>
      </>
    ),
  },
  {
    title: "Les lignes à lire avant de payer",
    body: (
      <>
        <p>Le prix affiché n’est pas toujours celui que tu paies à la fin.</p>
        <GuidePoints
          items={[
            { label: "Le plafond d’écoutes.", text: "Si ton morceau le dépasse, il faut racheter une licence. Regarde le prix de la suivante." },
            { label: "La date de fin.", text: "Après, tu repaies pour garder ton morceau en ligne." },
            { label: "Le pourcentage.", text: <>Certains vendeurs prennent une part de tes revenus en plus du prix. C’est l’inverse d’une <GuideLink href="/web/guides/prod-royalty-free">prod royalty free</GuideLink>.</> },
            { label: "La devise et les taxes.", text: "Un prix en dollars change avec le cours, et la taxe s’ajoute parfois au dernier écran." },
            { label: "L’abonnement.", text: <>Un petit prix peut être celui d’un mois. Fais d’abord <GuideLink href="/web/guides/abonnement-ou-unite">le calcul</GuideLink>.</> },
          ]}
        />
      </>
    ),
  },
  {
    title: "Combien faut-il mettre ?",
    body: (
      <>
        <p>Le moins possible pour commencer. Prends la licence la moins chère qui couvre ce que tu vas vraiment faire, et monte d’un niveau si le morceau marche.</p>
        <p>
          Payer l’exclusivité se justifie pour un titre que tu vas pousser. On t’aide à trancher dans <GuideLink href="/web/guides/licence-exclusive-ou-non">exclusive ou non exclusive</GuideLink>.
        </p>
      </>
    ),
  },
];

const faq = (customPrice: string | null): FaqItem[] => [
  {
    q: "Combien coûte une licence exclusive ?",
    a: `${customPrice ? `Chez Beatmakerz, une prod sur mesure, exclusive, coûte ${customPrice}.` : "Chez Beatmakerz, le prix d’une prod sur mesure, exclusive, est affiché sur sa page."} Pour une prod déjà au catalogue, écris-nous. Ailleurs, le prix se voit avec le beatmaker.`,
  },
  { q: "Pourquoi les prix changent autant d’un site à l’autre ?", a: "Parce que le mot « licence » ne couvre pas la même chose partout. Compare les écoutes permises, la durée, les fichiers et l’exclusivité." },
  { q: "Le WAV coûte plus cher que le MP3 ?", a: "Souvent, oui. Pas chez Beatmakerz : tu choisis l’un ou l’autre, au même prix." },
  { q: "Je dois payer une licence pour un freestyle ?", a: "Il te faut l’accord du beatmaker, même si tu ne gagnes rien. Certains le donnent gratuitement pour un usage non commercial : garde la preuve." },
  { q: "Je peux négocier le prix ?", a: "Pour une exclusive, ça vaut le coup de demander au beatmaker. Le prix d’une licence simple est le plus souvent fixe." },
];
