import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Le prix cité vient de l'API : la page se refait au plus toutes les 5 minutes. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideRoyaltyFree);

export default async function Page() {
  const { beatPrice } = await fetchGuideFacts();
  return (
    <GuidePage
      page={PAGES.guideRoyaltyFree}
      title="C’est quoi une prod royalty free ?"
      answer="Une prod royalty free, c’est une prod que tu paies une fois, sans reverser de pourcentage au beatmaker quand ton morceau est écouté. Elle n’est pas forcément gratuite, ni exclusive, ni sans limites."
      brief={[
        "Ce que ça veut dire : tu paies au départ, pas à chaque écoute.",
        "Ce que ça ne dit pas : l’exclusivité, le nombre d’écoutes permis, la Sacem. C’est la licence qui le dit.",
        "Chez Beatmakerz : tu paies la prod une fois, sans abonnement ni pourcentage.",
      ]}
      disclosure="Guide écrit par l’équipe Beatmakerz, qui vend des prods. Il explique un mot : il ne remplace ni ton contrat, ni l’avis d’un juriste."
      published="2026-12-08"
      sections={sections(beatPrice)}
      faq={faq}
      sources={[
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "les articles L111-1 (les droits de l’auteur) et L121-1 (droit d’être nommé)." },
        { href: "https://www.sacem.fr", label: "Sacem", note: "les droits des auteurs et des compositeurs." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "les articles 8 et 9, sur nos prods et nos licences." },
      ]}
    />
  );
}

const sections = (beatPrice: string | null): GuideSection[] => [
  {
    title: "Que veut dire le mot ?",
    body: (
      <>
        <p>Une royalty, c’est une part versée à l’auteur chaque fois que son œuvre rapporte. « Royalty free » veut dire sans cette part : tu règles la prod une fois, et le beatmaker ne te demande rien sur tes écoutes.</p>
        <p>En français, on dit souvent « libre de droits ». C’est trompeur : la prod a un auteur, et il a des droits dessus dès qu’il l’a créée (article L111-1 du Code de la propriété intellectuelle). Tu achètes une permission, pas la prod.</p>
      </>
    ),
  },
  {
    title: "À ne pas confondre",
    body: (
      <>
        <GuideTable
          caption="Royalty free, gratuite, non exclusive, exclusive : les différences"
          head={["Le mot", "Ce que tu paies", "Ce qu’il ne dit pas"]}
          rows={[
            { name: "Royalty free", cells: ["Un prix, une seule fois", "Si d’autres ont la même prod"] },
            { name: "Gratuite, ou free", cells: ["Rien au départ", "Si tu peux gagner de l’argent avec"] },
            { name: "Non exclusive", cells: ["Un prix, souvent bas", "S’il y a un pourcentage en plus"] },
            { name: "Exclusive", cells: ["Un prix plus élevé", "Si le beatmaker garde une part"] },
          ]}
        />
        <p>
          Une prod peut porter deux de ces mots : royalty free et non exclusive, par exemple. Pour les deux derniers, lis <GuideLink href="/web/guides/licence-exclusive-ou-non">quelle différence ça fait</GuideLink>.
        </p>
      </>
    ),
  },
  {
    title: "Qu’est-ce que ça ne couvre pas ?",
    body: (
      <GuidePoints
        items={[
          { label: "L’exclusivité.", text: "Sauf si c’est écrit, d’autres artistes peuvent acheter la même prod." },
          { label: "Les plafonds.", text: "Une licence peut être sans pourcentage et s’arrêter quand même à un nombre d’écoutes." },
          { label: "Les samples.", text: "Si la prod reprend un autre morceau, il faut aussi l’accord de ceux qui l’ont fait." },
          { label: "La revente.", text: "Tu sors un morceau. Tu ne revends pas la prod." },
          { label: "Les réclamations.", text: "YouTube peut reconnaître la prod dans le morceau d’un autre acheteur. Garde ta licence pour répondre." },
        ]}
      />
    ),
  },
  {
    title: "Et la Sacem ?",
    body: (
      <>
        <p>Royalty free n’efface pas la Sacem. Si le beatmaker en est membre, il touche ses droits de compositeur quand ton morceau est diffusé. En général, ce sont les plateformes, les radios et les salles qui les paient, pas toi.</p>
        <p>Tu es membre aussi ? Tu touches ta part pour le texte. Mettez-vous d’accord avant de déclarer le morceau.</p>
      </>
    ),
  },
  {
    title: "Un mot, trois usages",
    body: (
      <>
        <p>Tu verras « royalty free » sur des sites très différents. Regarde ce qu’on te vend.</p>
        <GuidePoints
          items={[
            { label: "Une prod pour rapper.", text: "Tu poses ta voix et tu sors le morceau." },
            { label: "Une musique pour vidéo.", text: "Elle est faite pour l’arrière-plan. Certains sites interdisent d’en faire une chanson." },
            { label: "Une boucle.", text: "Un bout de mélodie que les beatmakers utilisent pour composer. La même peut se retrouver dans plusieurs prods." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Comment vérifier avant de payer ?",
    body: (
      <>
        <p>Cherche ces mots dans la licence. Ils sont souvent en anglais.</p>
        <GuidePoints
          items={[
            { label: "« One-time fee » :", text: "tu paies une seule fois. C’est ce que tu veux lire." },
            { label: "« Royalties » avec un pourcentage :", text: "le beatmaker prend une part de tes revenus. Ce n’est pas royalty free." },
            { label: "« Publishing » ou « splits » :", text: "c’est le partage des droits d’auteur, ceux que gère la Sacem." },
            { label: "« Up to » avec un nombre de streams :", text: "il y a un plafond d’écoutes." },
            { label: "« Non-profit only » :", text: "tu n’as pas le droit de gagner d’argent avec." },
          ]}
        />
      </>
    ),
  },
  {
    title: "Et chez Beatmakerz ?",
    body: (
      <>
        <p>
          Nos conditions de vente parlent d’instrumentales « libres de droits ». Pour une prod du <GuideLink href="/web/catalogue">catalogue</GuideLink>, voilà ce que ça donne.
        </p>
        <GuidePoints
          items={[
            { label: "Tu paies une fois.", text: beatPrice ? `${beatPrice} la prod, sans pourcentage sur tes écoutes.` : "Le prix affiché sur la prod, sans pourcentage sur tes écoutes." },
            { label: "Tu peux :", text: "sortir ton morceau en streaming, en clip et sur scène." },
            { label: "Tu ne peux pas :", text: "revendre ou redistribuer la prod elle-même." },
            { label: "La limite :", text: "elle n’est pas exclusive, un autre artiste peut l’acheter." },
            { label: "Pas d’abonnement :", text: <>tu achètes à l’unité. On t’explique <GuideLink href="/web/guides/abonnement-ou-unite">quand c’est le bon calcul</GuideLink>.</> },
          ]}
        />
        <p>
          Tu es à la Sacem ? <GuideLink href="/web/contact">Écris-nous</GuideLink> avant de déclarer ton morceau, pour régler les parts.
        </p>
      </>
    ),
  },
];

const faq: FaqItem[] = [
  { q: "Royalty free, ça veut dire gratuit ?", a: "Non. Tu paies la prod, mais une seule fois. C’est la part sur tes écoutes qui disparaît, pas le prix d’achat." },
  { q: "Royalty free et libre de droits, c’est pareil ?", a: "Dans les annonces, souvent oui. Mais une prod a toujours un auteur, qui garde des droits : lis la licence pour savoir ce que tu peux faire." },
  { q: "Je peux sortir une prod royalty free sur Spotify ?", a: "Oui, si sa licence permet l’usage commercial. Celle de Beatmakerz le permet : streaming, clips, scène." },
  { q: "Je dois quand même citer le beatmaker ?", a: "Oui. En France, un auteur a le droit d’être nommé, même si tu ne lui dois plus d’argent. Mets son nom dans les crédits." },
  { q: "Je garde tout ce que mon morceau rapporte ?", a: "Le beatmaker ne prend pas de part sur tes écoutes. Ton distributeur peut en prendre une, et la Sacem partage les droits d’auteur à part." },
];
