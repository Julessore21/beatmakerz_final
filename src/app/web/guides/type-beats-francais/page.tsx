import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { pageMetadata, PAGES } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(PAGES.guideTypeBeats);

const sections: GuideSection[] = [
  {
    title: "Les adresses en un coup d’œil",
    body: (
      <>
        <GuideTable
          caption="Où trouver des type beats : à quoi sert chaque adresse"
          head={["Où", "Idéal pour", "Le piège"]}
          rows={[
            { name: "YouTube", href: "https://www.youtube.com", cells: ["Écouter et trouver un beatmaker", "Gratuit à écouter ne veut pas dire libre à sortir"] },
            { name: "BeatStars", href: "https://www.beatstars.com", cells: ["Acheter au beatmaker que tu as repéré", "Une licence différente par vendeur"] },
            { name: "Beatmakerz", href: "/web/catalogue", cells: ["Chercher par genre et par tempo, en français", "Pas de classement par nom de rappeur"] },
          ]}
        />
        <p>
          D’autres noms reviennent, comme Randomprod ou <GuideLink href="https://ojeezbeats.com">ojeezbeats.com</GuideLink>. On ne les a pas testés, donc ils ne sont pas dans la liste.
        </p>
      </>
    ),
  },
  {
    title: "YouTube, pour écouter",
    body: (
      <>
        <p>C’est là qu’il faut commencer. Tape « type beat » avec le nom d’un rappeur français, ou un style : drill, trap, cloud, boom bap. Ajoute l’année pour éviter les vieux sons.</p>
        <p>
          Une prod te plaît ? Ouvre la description. Tu dois y trouver le nom du beatmaker, le tempo, un lien d’achat et ce que tu as le droit de faire. S’il n’y a rien, passe à la suivante. On y a aussi <GuideLink href={SITE.socials.youtube}>notre chaîne</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "BeatStars, pour acheter au beatmaker",
    body: (
      <>
        <p>Le lien d’achat d’une vidéo mène parfois à une boutique BeatStars. Tu y écoutes le reste de son travail et tu choisis ta licence.</p>
        <p>
          Lis-la jusqu’au bout, car elle change d’un vendeur à l’autre. Si ça te freine, il y a <GuideLink href="/web/guides/alternative-francaise-beatstars">des alternatives en français</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Beatmakerz, pour chercher par style",
    body: (
      <>
        <p>
          Chez nous, pas de « type beat » au nom d’un rappeur. Tu filtres <GuideLink href="/web/catalogue">le catalogue</GuideLink> par genre et par tempo, tu écoutes l’extrait, et la licence permet de sortir ton morceau.
        </p>
        <p>
          Tu as un son précis en tête ? Envoie tes références : on compose ta <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Comment reconnaître une prod solide ?",
    body: (
      <>
        <p>Lance l’extrait et rappe dessus, même sans texte. En une minute, tu sais.</p>
        <GuidePoints
          items={[
            { label: "Ta voix passe.", text: "La mélodie te laisse de la place. Si tu dois crier pour t’entendre, laisse tomber." },
            { label: "La basse tient.", text: "Écoute au casque, puis au téléphone. Elle ne doit ni baver ni disparaître." },
            { label: "Ça bouge.", text: "Le refrain se distingue du couplet. Une boucle qui ne change jamais fatigue vite." },
            { label: "Le son respire.", text: "Rien ne sature. Une prod déjà trop forte est dure à mixer avec une voix." },
            { label: "La fiche est complète.", text: "Tempo, tonalité, formats : ton ingé son en aura besoin." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Quels droits vérifier avant de poser ?",
    body: (
      <>
        <p>En France, utiliser une prod sans l’accord de son auteur est interdit (article L122-4 du Code de la propriété intellectuelle). Avant de sortir ton morceau, vérifie quatre choses.</p>
        <GuidePoints
          items={[
            { label: "L’accord écrit.", text: "Une licence ou un contrat, pas un commentaire sous une vidéo." },
            { label: "Le mot « free ».", text: "Il veut souvent dire gratuit tant que le morceau ne rapporte rien." },
            { label: "Les samples.", text: "Si la prod reprend un autre morceau, demande si ce passage est autorisé." },
            { label: "Le nom du rappeur.", text: "« Type beat » décrit un style. L’artiste cité n’a rien validé : ne mets pas son nom sur ta sortie." },
          ]}
        />
        <p>
          Prêt à payer ? Compare d’abord <GuideLink href="/web/guides/acheter-prod-rap-france">où acheter ta prod</GuideLink>.
        </p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "C’est quoi, un type beat ?", a: "Une prod faite dans le style d’un artiste connu. Son nom est dans le titre pour que tu la trouves, mais il n’a pas participé." },
  { q: "Je peux sortir un type beat gratuit sur Spotify ?", a: "Seulement si le beatmaker l’autorise par écrit. Sinon, achète la licence avant de sortir le morceau." },
  {
    q: "« Free for profit » et « non profit », ça change quoi ?",
    a: "« Non profit » : tu peux poser dessus tant que le morceau ne rapporte rien. « Free for profit » : tu peux aussi gagner de l’argent avec, aux conditions du beatmaker.",
  },
  { q: "Pourquoi mon clip reçoit une réclamation sur YouTube ?", a: "Un autre artiste a pu déposer un morceau fait sur la même prod, et YouTube la reconnaît. Garde ta licence : c’est elle qui te permet de contester." },
  { q: "Comment avoir une prod que personne d’autre n’a ?", a: "Achète une exclusivité au beatmaker, ou commande une prod sur mesure. Celles de Beatmakerz sont exclusives et jamais remises en vente." },
];

export default function Page() {
  return (
    <GuidePage
      page={PAGES.guideTypeBeats}
      title="Où trouver des type beats français de qualité ?"
      answer="Écoute sur YouTube, puis achète sur BeatStars ou dans une boutique en français comme Beatmakerz. Un bon type beat laisse de la place à ta voix et vient avec une licence écrite."
      brief={[
        "Pour chercher : YouTube, avec « type beat » et le nom d’un rappeur ou d’un style.",
        "Pour choisir : rappe sur l’extrait. Si ta voix passe et que la basse tient, c’est bon signe.",
        "Pour sortir ton morceau : il te faut un accord écrit, même quand la prod est gratuite.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des prods et figure dans la liste. On dit aussi quand une autre adresse est meilleure."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "article L122-4, sur l’accord de l’auteur." },
        { href: "/web/faq", label: "Questions fréquentes Beatmakerz", note: "ce que permet notre licence." },
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos genres, nos tempos et les extraits." },
      ]}
    />
  );
}
