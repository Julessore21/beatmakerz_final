import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Le prix cité vient de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideSpotify);

export default async function Page() {
  const { beatPrice } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guideSpotify}
      title="Acheter une instru et avoir le droit de la sortir sur Spotify"
      answer="Achète une instru dont la licence permet l’usage commercial et le streaming, pose ta voix, puis envoie le morceau à un distributeur : c’est lui qui le met sur Spotify. Garde ta licence et ta preuve d’achat."
      brief={[
        "La licence d’abord : l’usage commercial et le streaming doivent être écrits.",
        "Le distributeur ensuite : tu ne peux pas envoyer ton morceau à Spotify toi-même.",
        "Tu sors un morceau, avec ta voix. L’instru seule, tu n’as en général pas le droit de la publier.",
      ]}
      disclosure="Guide écrit par l’équipe Beatmakerz, qui vend des instrus : notre offre est à la fin, le reste vaut pour n’importe quel vendeur. On résume les règles de Spotify sans les avoir relevées à une date précise, et elles changent : relis-les sur ses pages officielles, dans les sources, avant ta sortie."
      published="2026-12-08"
      sections={sections(beatPrice)}
      faq={faq}
      sources={[
        { href: "https://artists.spotify.com", label: "Spotify for Artists", note: "l’espace officiel des artistes : sortie, playlists et revenus." },
        { href: "https://support.spotify.com", label: "Aide Spotify", note: "les règles officielles, à jour." },
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "les articles L121-1 (droit d’être nommé) et L122-4 (accord de l’auteur)." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "ce que permettent nos licences." },
      ]}
    />
  );
}

const sections = (beatPrice: string | null): GuideSection[] => [
  {
    title: "Les étapes, de l’achat à la sortie",
    body: (
      <GuideTable
        caption="Sortir un morceau sur Spotify avec une instru achetée : les étapes"
        head={["Étape", "Ce que tu fais", "Le piège"]}
        rows={[
          { name: "1. Acheter", cells: ["Tu prends une licence qui cite le streaming", "Poser sur une instru gratuite, sans accord écrit"] },
          { name: "2. Ranger", cells: ["Tu gardes la licence, la preuve d’achat et le fichier", "Ne rien retrouver le jour d’une réclamation"] },
          { name: "3. Enregistrer", cells: ["Tu poses, tu fais mixer, tu exportes en WAV", "Envoyer une maquette pas finie"] },
          { name: "4. Distribuer", cells: ["Tu envoies le morceau à un distributeur", "Activer Content ID sans être seul sur l’instru"] },
          { name: "5. Créditer", cells: ["Tu mets le nom du beatmaker dans les crédits", "Mettre le nom d’un rappeur connu dans le titre"] },
          { name: "6. Sortir", cells: ["Tu choisis une date, quelques semaines plus tard", "Sortir trop vite pour proposer ton morceau aux playlists"] },
        ]}
      />
    ),
  },
  {
    title: "Quelle licence faut-il ?",
    body: (
      <>
        <p>En France, utiliser une instru sans l’accord de son auteur est interdit (article L122-4 du Code de la propriété intellectuelle). Cet accord, c’est ta licence. Vérifie quatre lignes.</p>
        <GuidePoints
          items={[
            { label: "L’usage commercial.", text: "Un morceau sur Spotify peut rapporter de l’argent : une licence non commerciale ne suffit pas." },
            { label: "Le streaming.", text: "Il doit être cité, ou compris dans l’usage commercial." },
            { label: "Le plafond.", text: "Si la licence s’arrête à un nombre d’écoutes, note-le : après, il en faut une autre." },
            { label: "La durée.", text: "S’il y a une date de fin, ton morceau n’est plus couvert après." },
          ]}
        />
        <p>
          Pas besoin d’être seul sur l’instru pour la sortir. On compare les deux dans <GuideLink href="/web/guides/licence-exclusive-ou-non">licence exclusive ou non</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Quelles preuves garder ?",
    body: (
      <>
        <p>Un distributeur ou une plateforme peut te demander de prouver tes droits. Fais un dossier par morceau, avec :</p>
        <GuidePoints
          items={[
            { label: "La licence.", text: "Le contrat, ou une copie des conditions du site le jour de l’achat." },
            { label: "Le paiement.", text: "La facture ou le mail de confirmation." },
            { label: "L’instru.", text: "Le fichier d’origine, son titre, le nom du beatmaker et le lien de la page." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Comment choisir un distributeur ?",
    body: (
      <>
        <p>Un distributeur, comme DistroKid, TuneCore ou iMusician, envoie ton morceau aux plateformes et te reverse ce qu’il rapporte. On n’a pas relevé leurs prix. Compare plutôt ces quatre points.</p>
        <GuidePoints
          items={[
            { label: "Comment tu paies.", text: "À l’année, à chaque sortie, ou avec une part de tes revenus." },
            { label: "Si tu arrêtes de payer.", text: "Demande si ton morceau reste en ligne." },
            { label: "Les instrus sous licence.", text: "Vérifie qu’il les accepte quand elles ne sont pas exclusives." },
            { label: "Content ID.", text: "Cette option repère ton son sur YouTube. Laisse-la décochée si d’autres peuvent acheter la même instru." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Comment remplir la fiche du morceau ?",
    body: (
      <GuidePoints
        items={[
          { label: "L’artiste.", text: "Ton nom de scène. Celui du beatmaker n’y va que si vous l’avez décidé ensemble." },
          { label: "Le titre.", text: "Le tien, sans « type beat » et sans le nom d’un autre rappeur." },
          { label: "Les crédits.", text: "Toi pour le texte, le beatmaker pour la musique. La loi lui donne le droit d’être nommé (article L121-1)." },
          { label: "Les droits.", text: "Si on te demande d’où vient l’instru, réponds qu’elle est sous licence. Ne coche pas « exclusive » si elle ne l’est pas." },
        ]}
      />
    ),
  },
  {
    title: "Quelles sont les règles de Spotify ?",
    body: (
      <>
        <GuidePoints
          items={[
            { label: "Passer par un distributeur ou un label.", text: "Un artiste n’envoie pas ses fichiers à Spotify lui-même." },
            { label: "Avoir tous les droits.", text: "Sur ta voix, l’instru et ses samples. Sinon, celui qui a les droits peut faire retirer ton morceau." },
            { label: "Pas de fausses écoutes.", text: "N’achète jamais de streams : ils ne sont pas payés, et ton morceau peut disparaître." },
            { label: "Un minimum d’écoutes.", text: "Un morceau doit atteindre un certain nombre d’écoutes sur un an avant de rapporter." },
            { label: "Les playlists se demandent avant.", text: "Tu proposes ton morceau à l’équipe de Spotify avant sa sortie, gratuitement, dans ton espace artiste." },
          ]}
        />
        <p>
          Les seuils et les délais du moment sont sur <GuideLink href="https://artists.spotify.com">Spotify for Artists</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Et si ton morceau est bloqué ?",
    body: (
      <>
        <p>Pas de panique : lis d’abord le motif. Si c’est l’instru, envoie ta licence et ta preuve d’achat à ton distributeur, puis préviens le vendeur.</p>
        <p>Ne renvoie pas le même morceau par un autre distributeur avant que ce soit réglé : tu risques un deuxième blocage.</p>
      </>
    ),
  },
  {
    title: "Avec une instru Beatmakerz",
    body: (
      <>
        <p>
          Chaque prod du <GuideLink href="/web/catalogue">catalogue</GuideLink> vient avec une licence qui permet le streaming, les clips et la scène{beatPrice ? ` (${beatPrice} la prod)` : ""}. Tu la télécharges en MP3 ou en WAV dès le paiement.
        </p>
        <p>Elle n’est pas exclusive, et tu ne peux pas revendre ni redistribuer l’instru elle-même. On ne s’occupe ni du mixage de ta voix, ni de la distribution.</p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Je peux sortir l’instru toute seule, sans ma voix ?", a: "Pas avec une licence Beatmakerz : la revente et la redistribution de la prod elle-même sont interdites. Tu sors un morceau, avec ta voix dessus." },
  { q: "Il faut une licence exclusive pour Spotify ?", a: "Non. Une licence non exclusive suffit si elle permet l’usage commercial et le streaming." },
  { q: "C’est pareil pour Deezer et Apple Music ?", a: "Pour les droits, oui, si ta licence permet le streaming sans citer une seule plateforme. Ton distributeur peut envoyer le morceau partout en même temps." },
  { q: "Mon morceau dépasse le plafond de ma licence, je fais quoi ?", a: "Écris au vendeur et prends la licence au-dessus. Fais-le avant d’atteindre le plafond : après, ton morceau n’est plus couvert." },
  { q: "Je dois être à la Sacem pour sortir un morceau ?", a: "Non. Elle sert à toucher tes droits d’auteur quand le morceau est diffusé. Si tu y es, mets-toi d’accord avec le beatmaker sur les parts avant de déclarer." },
];
