import { GuideLink, GuidePage, GuideTable, type GuideSection } from "@/components/GuidePage";
import { GuidePoints } from "@/components/GuidePoints";
import type { FaqItem } from "@/lib/faq";
import { pageMetadata, PAGES } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.guideTrouver);

export default function Page() {
  return (
    <GuidePage
      page={PAGES.guideTrouver}
      title="Comment trouver un beatmaker français pour mon projet ?"
      answer="Cherche d’abord dans les crédits des morceaux que tu aimes, puis sur YouTube, les réseaux et les sites de prods. Écoute cinq prods du même beatmaker, puis règle le prix, le délai et les droits par écrit avant de payer."
      brief={[
        "Où chercher : les crédits, YouTube, les réseaux, les sites de prods, les studios près de chez toi.",
        "Comment juger : cinq prods écoutées en entier, dans ton style, avec ta voix dessus.",
        "Avant de payer : prix, délai, retouches, fichiers et droits, par écrit.",
      ]}
      disclosure="Guide écrit par l’équipe Beatmakerz. On vend des prods et on en compose sur mesure : notre offre est à la fin, le reste vaut pour n’importe quel beatmaker."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "les articles L121-1 (droit d’être nommé), L131-2 et L131-3 (cession par écrit) et L213-1 (producteur)." },
        { href: "https://www.sacem.fr", label: "Sacem", note: "la déclaration d’un morceau et les parts de chacun." },
      ]}
    />
  );
}

const sections: GuideSection[] = [
  {
    title: "Où chercher ?",
    body: (
      <>
        <p>Pars de ce que tu écoutes déjà. Le nom du beatmaker est souvent dans les crédits du morceau ou sous le clip.</p>
        <GuideTable
          caption="Où chercher un beatmaker français"
          head={["Où", "Ce que tu y trouves", "La limite"]}
          rows={[
            { name: "Les crédits des morceaux", cells: ["Le nom derrière un son que tu aimes", "Les plus connus sont durs à joindre"] },
            { name: "YouTube", cells: ["Beaucoup de prods à écouter en entier", "Le pays du beatmaker est rarement indiqué"] },
            { name: "Instagram et TikTok", cells: ["Son travail récent, un contact direct", "Rien n’est écrit : le contrat est à demander"] },
            { name: "Les sites de prods", cells: ["Un prix, une licence, un paiement en ligne", "Tu ne parles pas toujours au beatmaker"] },
            { name: "Les plateformes de freelances", cells: ["Des profils à comparer et des avis", "Les droits changent d’une annonce à l’autre"] },
            { name: "Studios et scènes ouvertes", cells: ["Une vraie rencontre, près de chez toi", "Moins de choix"] },
          ]}
        />
        <p>
          Tu veux commander tout de suite ? On compare les options dans <GuideLink href="/web/guides/commander-prod-sur-mesure">où commander une prod sur mesure</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Pourquoi un beatmaker français ?",
    body: (
      <>
        <p>Vous parlez la même langue : il comprend ton texte et tes références. Le contrat est en français, le prix en euros.</p>
        <p>Pour savoir à qui tu as affaire, lis les mentions légales de son site et écris-lui avant de payer. Un beatmaker belge, suisse ou québécois peut aussi très bien faire l’affaire.</p>
      </>
    ),
  },
  {
    title: "Comment juger son travail ?",
    body: (
      <GuidePoints
        items={[
          { lead: "Écoute cinq prods en entier.", text: "Une bonne intro ne fait pas une bonne prod." },
          { lead: "Pose dessus.", text: "Si ta voix ne trouve pas sa place, la prod est trop chargée pour toi." },
          { lead: "Change d’écouteurs.", text: "La basse doit tenir au casque comme sur le téléphone." },
          { lead: "Cherche des morceaux sortis.", text: "Ils montrent ce que ses prods donnent avec une voix." },
          { lead: "Reste dans ton style.", text: "Un très bon beatmaker de drill n’est pas forcément celui de ton morceau lofi." },
          { lead: "Regarde comment il répond.", text: "S’il te pose des questions sur ton projet, c’est bon signe." },
        ]}
      />
    ),
  },
  {
    title: "Quoi régler avant de payer ?",
    body: (
      <>
        <p>En France, une cession de droits d’auteur se fait par écrit. Le contrat nomme chaque droit cédé, pour quel usage, où et pendant combien de temps (articles L131-2 et L131-3 du Code de la propriété intellectuelle).</p>
        <GuidePoints
          items={[
            { lead: "Le prix.", text: "Tout compris : composition, retouches, fichiers et droits." },
            { lead: "Le délai.", text: "Une date, pas « bientôt »." },
            { lead: "Les retouches.", text: "Combien sont comprises, et le prix de la suivante." },
            { lead: "Les fichiers.", text: "MP3, WAV, et les pistes séparées si ton ingé son en a besoin." },
            { lead: "Les droits.", text: "Exclusifs ou non, pour le streaming, les clips et la scène." },
            { lead: "Le crédit.", text: "Comment son nom apparaît. Même en exclusivité, un auteur garde le droit d’être nommé (article L121-1)." },
            { lead: "La Sacem.", text: "Les parts de chacun, si l’un de vous en est membre." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Quels pièges éviter ?",
    body: (
      <GuidePoints
        items={[
          { lead: "Rien d’écrit.", text: "Tu paies, tu sors le morceau, et rien ne prouve que tu en as le droit." },
          { lead: "« Libre de droits », sans licence.", text: "C’est la licence qui dit ce que tu peux faire de la prod." },
          { lead: "Le sample caché.", text: "Un extrait d’un autre disque demande un accord. Demande si la prod en contient : ton morceau pourrait être retiré." },
          { lead: "L’exclusivité tardive.", text: "Si la prod a déjà été vendue en licence simple, d’autres morceaux l’utilisent déjà." },
          { lead: "Le paiement « entre proches ».", text: "Il te laisse peu de recours en cas de problème." },
          { lead: "La promesse de vues.", text: "Un beatmaker vend une prod. Personne ne peut te garantir des écoutes." },
        ]}
      />
    ),
  },
  {
    title: "Quoi lui écrire ?",
    body: (
      <p>
        Fais court : qui tu es, un de tes morceaux, le style que tu cherches, ta date et ton budget. Le message type est prêt à copier dans <GuideLink href="/web/guides/decrire-sa-prod">décris ta prod à un beatmaker</GuideLink>.
      </p>
    ),
  },
  {
    title: "Et Beatmakerz ?",
    body: (
      <>
        <p>
          Beatmakerz est un site français de prods pour rappeurs. Écoute le <GuideLink href="/web/catalogue">catalogue</GuideLink> pour juger le son. S’il te parle, tu peux commander une <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink> : elle est exclusive, avec un contrat de cession, et n’est jamais remise en vente.
        </p>
        <p>Le site ne te fait pas choisir le beatmaker, et ne propose pas de séance en studio. Si c’est ce que tu cherches, quelqu’un près de chez toi sera un meilleur choix.</p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Je dois rencontrer le beatmaker en vrai ?", a: "Non. Une prod se commande très bien à distance, avec un message précis et un accord écrit. La rencontre aide surtout si tu veux composer avec lui." },
  { q: "Un beatmaker débutant, c’est risqué ?", a: "Pas forcément. Juge ses prods, pas son nombre d’abonnés, et demande-lui le même contrat qu’à un autre." },
  { q: "Je peux avoir une prod gratuite ?", a: "Oui, certains beatmakers échangent une prod contre un crédit ou une part des droits. Fais-le écrire quand même, pour savoir si tu peux sortir le morceau." },
  { q: "Licence simple ou exclusive ?", a: "Avec une licence simple, d’autres artistes peuvent poser sur la même prod. Avec une exclusive, elle n’est plus vendue à personne après toi." },
  { q: "Beatmaker ou producteur, c’est pareil ?", a: "Pas tout à fait. Le beatmaker compose l’instrumentale. Pour la loi, le producteur est celui qui a l’initiative et la responsabilité de l’enregistrement : si tu paies ton studio et sors ton son toi-même, c’est souvent toi." },
  { q: "Qui touche l’argent de la Sacem ?", a: "Les auteurs et les compositeurs déclarés sur le morceau, s’ils sont membres. Le beatmaker est compositeur : mettez-vous d’accord sur les parts avant de déclarer." },
];
