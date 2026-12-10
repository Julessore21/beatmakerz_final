import { GuideLink, GuidePage, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchStyleFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prods et les prix du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideCloud);

export default async function Page() {
  const cloud = await fetchStyleFacts(/cloud/i);

  const sections: GuideSection[] = [
    {
      title: "BeatStars, pour le choix",
      body: (
        <>
          <p>
            <GuideLink href="https://www.beatstars.com">BeatStars</GuideLink> est la première adresse à ouvrir, surtout pour l’emo trap. Le style vient des États-Unis, et des beatmakers du monde entier y vendent leurs prods.
          </p>
          <p>Garde deux ou trois vendeurs qui te plaisent, et fouille chez eux : un beatmaker garde souvent la même couleur d’une prod à l’autre. Lis chaque licence avant de payer.</p>
        </>
      ),
    },
    {
      title: "Traktrain, pour fouiller plus loin",
      body: (
        <p>
          <GuideLink href="https://traktrain.com">Traktrain</GuideLink> est une autre place de marché de beats, en anglais. Vas-y quand tout se ressemble sur BeatStars. Là aussi, chaque vendeur fixe son prix et ses droits.
        </p>
      ),
    },
    {
      title: "Beatmakerz, pour le cloud en français",
      body: (
        <>
          <p>
            Chez nous, tu trouves <GuideLink href={cloud.href}>des prods cloud dans le catalogue</GuideLink>. Une seule licence, en français, qui permet le streaming, les clips et la scène.
          </p>
          {cloud.rows.length > 0 && <GuideTable caption="Des prods cloud du catalogue Beatmakerz" head={["Prod", "Genre", "Tempo", "Prix"]} rows={cloud.rows} />}
          <p>
            Pour l’emo trap, BeatStars et Traktrain te donneront plus de choix que nous. Tu peux aussi nous envoyer tes références pour une <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "YouTube, pour te faire l’oreille",
      body: (
        <>
          <p>
            Lance <GuideLink href="https://www.youtube.com/results?search_query=cloud+rap+type+beat">une recherche sur YouTube</GuideLink> et écoute cinq prods. Note ce qui revient dans celles que tu gardes : une guitare, de l’écho, une vitesse. Ce sont tes prochains mots à taper.
          </p>
          <p>Pour sortir ton morceau, passe par le lien d’achat sous la vidéo.</p>
        </>
      ),
    },
    {
      title: "SoundCloud, pour remonter au beatmaker",
      body: (
        <>
          <p>
            L’emo rap a grandi sur <GuideLink href="https://soundcloud.com">SoundCloud</GuideLink>, et le cloud rap y est partout. Cherche un morceau que tu aimes : le nom du beatmaker est souvent dans le titre, après « prod. ». Ouvre son profil, il y laisse parfois un mail ou le lien de sa boutique.
          </p>
          <p>Attention, un bouton de téléchargement ne te donne pas le droit de sortir un morceau. Demande une licence.</p>
        </>
      ),
    },
    {
      title: "Cloud rap ou emo trap ?",
      body: (
        <>
          <p>Le cloud rap installe une ambiance. L’emo trap raconte une blessure.</p>
          <GuideTable
            caption="La différence entre le cloud rap et l’emo trap"
            head={["Ce que tu écoutes", "Cloud rap", "Emo trap"]}
            rows={[
              { name: "La mélodie", cells: ["Des nappes de synthé, beaucoup d’écho", "Une guitare ou un piano triste, en boucle"] },
              { name: "La batterie", cells: ["Discrète, un peu lointaine", "Celle de la trap, bien devant"] },
              { name: "La voix", cells: ["Planante, souvent avec de l’Auto-Tune", "Chantée, parfois presque criée"] },
              { name: "Les textes", cells: ["Des images, une humeur", "Une rupture, un manque, une colère"] },
              { name: "Pour te repérer", cells: ["Yung Lean, PNL", "Lil Peep, Juice WRLD"] },
            ]}
          />
        </>
      ),
    },
    {
      title: "Les mots à taper",
      body: (
        <>
          <p>Cherche en anglais, même pour un beatmaker français : beaucoup nomment leurs prods comme ça.</p>
          <GuideTable
            caption="Les mots à taper pour trouver une prod cloud rap ou emo trap"
            head={["Tu veux", "Tape", "Puis ajoute"]}
            rows={[
              { name: "Planer", cells: ["« cloud rap type beat »", "« ethereal », « ambient » ou « dreamy »"] },
              { name: "Planer à la française", cells: ["« PNL type beat »", "« cloud » ou « planant »"] },
              { name: "Une guitare triste", cells: ["« emo trap type beat »", "« sad guitar » ou « acoustic »"] },
              { name: "Un son plus rock", cells: ["« emo rap type beat »", "« rock » ou « pop punk »"] },
              { name: "Entre les deux", cells: ["« melodic trap type beat »", "« sad » ou « dark »"] },
            ]}
          />
          <p>Ne filtre pas trop vite par tempo : une prod notée à 140 BPM peut se ressentir à 70.</p>
          <p>
            Tu veux plus doux ? Regarde <GuideLink href="/web/guides/prods-lofi">les prods lofi</GuideLink>. Plus dur ? <GuideLink href="/web/guides/prod-trap-pas-chere">Les prods trap</GuideLink>.
          </p>
        </>
      ),
    },
  ];

  const faq: FaqItem[] = [
    { q: "Emo rap et emo trap, c’est pareil ?", a: "Presque. L’emo rap mélange le rap et l’emo, un rock à fleur de peau. L’emo trap insiste sur la batterie de la trap. Pour trouver une prod, tape les deux." },
    { q: "PNL, c’est du cloud rap ?", a: "On les range souvent là, pour leurs prods planantes et leurs voix à l’Auto-Tune. C’est un bon repère si tu cherches du cloud rap en français." },
    { q: "Je peux poser sur un album d’instrus acheté sur Bandcamp ?", a: "Pas sans accord. En l’achetant, tu peux l’écouter. Pour poser dessus et sortir le morceau, écris à l’artiste et demande une licence." },
    { q: "Il faut savoir chanter ?", a: "Non, mais tenir une note aide, surtout en emo trap. Regarde la tonalité sur la fiche de la prod : c’est elle qu’il faut régler dans l’Auto-Tune." },
    { q: "Une guitare en boucle, c’est un sample ?", a: "Pas toujours. Elle peut être jouée, venir d’une banque de sons, ou d’un morceau existant. Dans ce dernier cas, il faut l’accord de ceux qui ont les droits : demande avant d’acheter." },
  ];

  return (
    <GuidePage
      page={PAGES.guideCloud}
      title="Où trouver des prods cloud rap ou emo trap ?"
      answer="Achète tes prods cloud rap ou emo trap sur BeatStars ou Traktrain pour le choix, ou sur Beatmakerz pour du cloud en français. Pour repérer un son, commence par YouTube et SoundCloud."
      brief={[
        "Le cloud rap plane : des nappes, de l’écho, une batterie discrète.",
        "L’emo trap se confie : une guitare triste, une grosse batterie, une voix chantée.",
        "À taper : « cloud rap type beat » ou « emo trap type beat », puis un mot d’ambiance.",
      ]}
      disclosure="Juge et partie : cette liste est écrite par l’équipe Beatmakerz, qui y figure. On dit aussi où les autres sont meilleurs. On n’a relevé ni leurs prix ni leurs licences : lis-les chez eux avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "https://en.wikipedia.org/wiki/Cloud_rap", label: "Cloud rap, sur Wikipédia", note: "l’histoire du style, en anglais." },
        { href: "https://en.wikipedia.org/wiki/Emo_rap", label: "Emo rap, sur Wikipédia", note: "l’histoire du style, en anglais." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://traktrain.com", label: "Traktrain", note: "le site officiel, pour la même chose." },
        { href: "https://soundcloud.com", label: "SoundCloud", note: "pour écouter et retrouver un beatmaker." },
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos prods cloud, leur tempo et leur prix." },
      ]}
    />
  );
}
