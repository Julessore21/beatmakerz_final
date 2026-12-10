import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts, fetchStyleFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prods et les prix du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideLofi);

export default async function Page() {
  const [{ beatPrice }, lofi] = await Promise.all([fetchGuideFacts(), fetchStyleFacts(/lo[ -]?fi/i)]);

  const sections: GuideSection[] = [
    {
      title: "Où en acheter ?",
      body: (
        <>
          <GuideTable
            caption="Où acheter des prods lofi pour poser"
            head={["Où", "Ce que tu y trouves", "À savoir"]}
            rows={[
              { name: "Beatmakerz", href: lofi.href, cells: [`Des prods pour rappeurs, en français${beatPrice ? ` : ${beatPrice} l’unité` : ""}`, "La lofi n’est qu’une partie du catalogue"] },
              { name: "BeatStars", href: "https://www.beatstars.com", cells: ["Beaucoup de lofi, de vendeurs du monde entier", "Chaque vendeur a son prix et sa licence"] },
              { name: "Airbit", href: "https://airbit.com", cells: ["Le même principe, avec d’autres beatmakers", "Là aussi, la licence change d’un vendeur à l’autre"] },
              { name: "Un beatmaker en direct", cells: ["Son univers, et parfois une version plus légère si tu demandes", "L’accord doit être écrit"] },
            ]}
          />
          <p>Tu ne fais que de la lofi ? BeatStars te donnera plus de choix que nous. Tu en veux une pour ton prochain son, sans lire un contrat en anglais ? Commence ici.</p>
          <p>Ureshima Beats et SoundClick reviennent aussi quand on pose la question à une IA. On ne les a pas testés, donc ils ne sont pas dans le tableau.</p>
        </>
      ),
    },
    ...(lofi.rows.length
      ? [
          {
            title: "Des prods lofi à écouter",
            body: (
              <>
                <GuideTable caption="Des prods lofi du catalogue Beatmakerz" head={["Prod", "Genre", "Tempo", "Prix"]} rows={lofi.rows} />
                <p>
                  Chaque fiche a son extrait. Pour tout voir, ouvre <GuideLink href={lofi.href}>la lofi du catalogue</GuideLink>.
                </p>
              </>
            ),
          },
        ]
      : []),
    {
      title: "Lofi à écouter ou lofi à poser ?",
      body: (
        <>
          <p>Beaucoup de lofi est faite pour travailler ou s’endormir, sans voix. La mélodie y tient déjà le rôle du chanteur : si tu poses dessus, vous êtes deux à parler.</p>
          <GuideTable
            caption="Reconnaître une prod lofi qui laisse de la place à la voix"
            head={["Ce que tu écoutes", "Faite pour écouter", "Faite pour poser"]}
            rows={[
              { name: "La mélodie", cells: ["Elle change sans arrêt", "Une boucle courte, avec des silences"] },
              { name: "Les instruments", cells: ["Un piano ou une guitare à la hauteur de ta voix", "Ils jouent plus grave ou plus aigu que toi"] },
              { name: "La batterie", cells: ["Presque effacée", "Douce, mais tu sens où poser"] },
              { name: "Le grain", cells: ["Les craquements passent devant", "Ils restent au fond"] },
              { name: "La structure", cells: ["La même boucle du début à la fin", "Un refrain qui s’ouvre"] },
            ]}
          />
          <p>
            Tu veux un son plus planant, avec plus d’écho ? Regarde plutôt <GuideLink href="/web/guides/prods-cloud-rap-emo-trap">le cloud rap</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Comment tester avant d’acheter ?",
      body: (
        <GuidePoints
          items={[
            { label: "Parle dessus.", text: "Lance l’extrait et lis ton texte à voix normale. Si tu hausses le ton, la prod est trop pleine." },
            { label: "Enregistre-toi.", text: "Un mémo vocal au téléphone suffit. Tu dois comprendre chaque mot à la réécoute." },
            { label: "Fredonne ton refrain.", text: "Si tu reprends la mélodie du piano sans le vouloir, elle prend ta place." },
            { label: "Remets-la le lendemain.", text: "Une boucle lofi revient des dizaines de fois. Mieux vaut savoir avant si elle te lasse." },
          ]}
        />
      ),
    },
    {
      title: "Quel tempo prendre ?",
      body: (
        <>
          <p>La lofi tourne souvent entre 70 et 90 BPM. C’est lent : chaque mot s’entend, chaque hésitation aussi. Prends le bas si ton texte est parlé, le haut si ton débit est serré.</p>
          <p>
            Dans <GuideLink href="/web/catalogue">le catalogue</GuideLink>, règle le tempo sur « {"< 90 BPM"} ». Regarde aussi « 140 + BPM » : une lofi notée à 160 se ressent souvent à 80.
          </p>
        </>
      ),
    },
    {
      title: "Le piège des samples",
      body: (
        <>
          <p>La lofi adore les vieux disques de jazz et de soul. Si ta prod en reprend un, la licence du beatmaker ne suffit pas : il faut aussi l’accord de ceux qui ont les droits sur le disque.</p>
          <p>Pose une question avant de payer : « La mélodie est jouée ou samplée ? » Si elle est samplée, demande la preuve que c’est autorisé. Sans réponse claire, change de prod.</p>
          <p>
            Chez nous, les <GuideLink href="/web/cgv">conditions de vente</GuideLink> garantissent des prods libres de droits, à utiliser selon la licence achetée.
          </p>
        </>
      ),
    },
  ];

  const faq: FaqItem[] = [
    {
      q: "Combien coûte une prod lofi ?",
      a: `${beatPrice ? `Chez Beatmakerz, ${beatPrice}, sans abonnement.` : "Chez Beatmakerz, le prix est affiché sur chaque fiche, sans abonnement."} Ailleurs, chaque vendeur fixe le sien.`,
    },
    { q: "Je peux poser sur la lofi d’une radio YouTube ?", a: "Pas sans accord. Ces radios diffusent les morceaux de plusieurs artistes : retrouve le titre, puis écris à son auteur." },
    { q: "Lofi ou boom bap, quelle différence ?", a: "Le boom bap met la batterie devant, sèche et forte. La lofi l’adoucit, ralentit, et garde exprès les défauts : souffle, craquements, notes un peu fausses." },
    { q: "On peut chanter sur une prod lofi ?", a: "Oui. Choisis une mélodie simple, et regarde la tonalité sur la fiche pour savoir si elle va à ta voix." },
    { q: "Il faut un bon micro pour poser sur de la lofi ?", a: "Un micro simple peut suffire, le style supporte un son brut. Enregistre au calme : le bruit de ta pièce s’ajoute au souffle de la prod." },
  ];

  return (
    <GuidePage
      page={PAGES.guideLofi}
      title="Où trouver des prods lofi à acheter pour poser ?"
      answer="Achète tes prods lofi à l’unité sur Beatmakerz, en français, ou sur BeatStars et Airbit pour le choix. Prends-en une à la mélodie simple, qui laisse des silences pour ta voix."
      brief={[
        "Où : Beatmakerz pour un achat simple, BeatStars ou Airbit pour fouiller.",
        "Laquelle : une boucle courte, une batterie douce mais présente, des craquements au fond.",
        "Le piège : le sample d’un vieux disque, que la licence du beatmaker ne couvre pas.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des prods lofi. On dit aussi quand un autre site est meilleur. On n’a pas relevé les prix des autres : lis-les chez eux avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos prods lofi, leur tempo et leur prix." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "la garantie et la licence." },
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "article L122-4, sur la reprise d’une œuvre, même en partie." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://airbit.com", label: "Airbit", note: "le site officiel, pour la même chose." },
      ]}
    />
  );
}
