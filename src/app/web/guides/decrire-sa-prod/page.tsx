import { GuideLink, GuidePage, GuideTable, type GuideSection } from "@/components/GuidePage";
import { GuidePoints } from "@/components/GuidePoints";
import { CopyBlock } from "@/components/ui/CopyBlock";
import type { FaqItem } from "@/lib/faq";
import { pageMetadata, PAGES } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.guideDecrire);

export default function Page() {
  return (
    <GuidePage
      page={PAGES.guideDecrire}
      title="Décris ta prod à un beatmaker et reçois le son que tu veux"
      answer="Donne au beatmaker cinq choses : un style, un tempo, une ambiance, deux ou trois morceaux de référence, et ce que tu ne veux pas. Dix lignes claires suffisent."
      brief={[
        "Un seul style, un tempo en BPM, trois mots d’ambiance au plus.",
        "Deux ou trois morceaux de référence, avec ce que tu aimes dans chacun.",
        "Le message type est juste en dessous : copie, remplis, envoie.",
      ]}
      disclosure="Guide écrit par l’équipe Beatmakerz, qui compose des prods sur mesure. Le message type marche avec n’importe quel beatmaker."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "l’article L122-4, sur la reproduction d’une œuvre sans l’accord de son auteur." },
        { href: "/web/prodsurmesure", label: "Prod sur mesure Beatmakerz", note: "les informations demandées dans notre formulaire." },
      ]}
    />
  );
}

const MESSAGE = `Salut,

Je cherche une prod sur mesure pour [un single, un EP, un freestyle].

Style : [trap, drill, cloud, boom bap…]
Tempo : [140 BPM, ou « comme le morceau 1 »]
Ambiance : [trois mots au plus : sombre, planant, lent]
Instruments : [ce que tu veux entendre : piano, guitare, 808…]
Je ne veux pas : [ce qui te ferait dire non]

Mes références :
1. [lien] : j’aime [la mélodie, la batterie, la basse] à [1:12]
2. [lien] : j’aime [la mélodie, la batterie, la basse] à [0:45]

Le thème du morceau : [une phrase]
Ma voix : [rap, chant ou les deux], [lien vers une maquette si tu en as une]
Structure : [intro courte, couplet, refrain, couplet, refrain]

Pour quand : [une date]
Droits : [exclusifs ou non], pour [streaming, clip, scène]
Fichiers : [MP3, WAV, pistes séparées]

Tu peux me dire ton prix, ton délai et le nombre de retouches comprises ?`;

const sections: GuideSection[] = [
  {
    title: "Le message à copier",
    body: (
      <>
        <p>Remplace ce qui est entre crochets. Tu ne sais pas quoi mettre sur une ligne ? Enlève-la, plutôt que de répondre au hasard.</p>
        <CopyBlock label="Message type" text={MESSAGE} />
      </>
    ),
  },
  {
    title: "Flou ou précis ?",
    body: (
      <>
        <p>Un beatmaker ne peut pas jouer « stylé ». Il peut jouer une vitesse, un instrument, un passage qu’il entend.</p>
        <GuideTable
          caption="Décrire sa prod : ce qui est flou et ce qui aide"
          head={["Ligne", "Trop flou", "Ce qui aide"]}
          rows={[
            { name: "Style", cells: ["« Un truc qui bouge »", "« De la drill, avec une basse qui glisse »"] },
            { name: "Tempo", cells: ["« Rapide »", "« 140 BPM »"] },
            { name: "Ambiance", cells: ["« Stylé »", "« Sombre et mélancolique »"] },
            { name: "Instruments", cells: ["« Du piano, peut-être »", "« Un piano seul au début, la basse au refrain »"] },
            { name: "Référence", cells: ["« Comme tel rappeur »", "« Ce morceau, la mélodie de 0:20 à 0:45 »"] },
            { name: "Refus", cells: ["Rien", "« Pas de voix samplée »"] },
          ]}
        />
      </>
    ),
  },
  {
    title: "Comment trouver le tempo ?",
    body: (
      <>
        <p>Le tempo, c’est la vitesse de la prod, en battements par minute (BPM). Prends un morceau sur lequel tu poses bien, tape du pied pendant 15 secondes, compte, et multiplie par quatre.</p>
        <p>Un même morceau peut se compter à 70 ou à 140 BPM, selon qu’on tape un temps sur deux. Ajoute toujours le lien : il lève le doute.</p>
        <p>
          Tu peux aussi filtrer notre <GuideLink href="/web/catalogue">catalogue</GuideLink> par tempo, juste pour entendre ce qui te va.
        </p>
      </>
    ),
  },
  {
    title: "Quels morceaux de référence envoyer ?",
    body: (
      <>
        <p>Deux ou trois morceaux qui vont dans le même sens. Pour chacun, dis ce que tu aimes et à quelle seconde on l’entend.</p>
        <p>Une référence donne une direction, ce n’est pas un modèle à copier. Reproduire une œuvre, même en partie, sans l’accord de son auteur est interdit (article L122-4 du Code de la propriété intellectuelle). Vise la même ambiance, pas la même mélodie.</p>
      </>
    ),
  },
  {
    title: "Les mots utiles",
    body: (
      <GuidePoints
        items={[
          { lead: "808 :", text: "la basse grave et ronde de la trap et de la drill. Son nom vient d’une boîte à rythmes." },
          { lead: "Drums :", text: "toute la batterie." },
          { lead: "Hi-hat :", text: "la petite cymbale qui donne le débit." },
          { lead: "Loop :", text: "une boucle, souvent la mélodie qui revient." },
          { lead: "Topline :", text: "la mélodie chantée par-dessus la prod." },
          { lead: "Pistes séparées (stems) :", text: "chaque élément dans son fichier, pour le mixage." },
        ]}
      />
    ),
  },
  {
    title: "Les erreurs à éviter",
    body: (
      <GuidePoints
        items={[
          { lead: "Dix références.", text: "Personne ne sait laquelle suivre." },
          { lead: "Deux envies contraires.", text: "« Festif et triste » peut marcher, mais dis lequel passe devant." },
          { lead: "Oublier ta voix.", text: "Une maquette au téléphone suffit pour montrer où tu es à l’aise." },
          { lead: "Parler des droits après.", text: "Exclusif ou non, ça change le prix : dis-le dès le premier message." },
        ]}
      />
    ),
  },
  {
    title: "Et sur Beatmakerz ?",
    body: (
      <>
        <p>
          Le formulaire de <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink> reprend ces lignes : un genre, jusqu’à trois ambiances, le tempo, la tonalité si tu la connais, les instruments, ton brief et un lien de référence. Si tu as plusieurs références, mets les autres liens dans le brief.
        </p>
        <p>Ton brief part avec le paiement, puis on te recontacte par mail. La prod est exclusive, avec un contrat de cession.</p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Je ne connais pas le BPM, je fais comment ?", a: "Envoie un morceau dont la vitesse te va. Le beatmaker retrouvera le tempo." },
  { q: "Combien de références envoyer ?", a: "Deux ou trois, qui vont dans le même sens, avec ce que tu aimes dans chacune." },
  { q: "Je dois donner la tonalité ?", a: "Non. Si tu ne la connais pas, envoie une maquette de ta voix : elle montre où tu es à l’aise. Sur Beatmakerz, la tonalité est facultative." },
  { q: "Je peux demander la même prod qu’un morceau connu ?", a: "La même ambiance, oui. La même mélodie, non : reproduire une œuvre sans l’accord de son auteur est interdit." },
  { q: "Mon texte doit être écrit avant ?", a: "Non. Donne le thème et l’énergie du morceau, ça suffit pour composer." },
  { q: "Et si la prod ne me plaît pas ?", a: "Tout dépend de ce que vous avez réglé avant. Demande combien de retouches sont comprises au moment de commander." },
];
