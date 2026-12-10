import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts, fetchStyleFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prods et les prix du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideDrill);

export default async function Page() {
  const [{ beatPrice }, drill] = await Promise.all([fetchGuideFacts(), fetchStyleFacts(/drill/i)]);

  const sections: GuideSection[] = [
    {
      title: "Les sites à voir",
      body: (
        <>
          <GuideTable
            caption="Où acheter un beat drill pour un premier son"
            head={["Où", "Bien pour", "La limite"]}
            rows={[
              { name: "Beatmakerz", href: drill.href, cells: [`Un premier achat simple, en français${beatPrice ? ` : ${beatPrice} la prod` : ""}`, "Un seul catalogue, donc moins de choix"] },
              { name: "BeatStars", href: "https://www.beatstars.com", cells: ["Fouiller dans beaucoup de drill, de tous les pays", "Un prix et une licence par vendeur"] },
              { name: "Airbit", href: "https://airbit.com", cells: ["Écouter d’autres vendeurs, sur le même principe", "Pareil : tout dépend du vendeur"] },
              { name: "YouTube", href: "https://www.youtube.com/results?search_query=drill+type+beat", cells: ["Te faire l’oreille sans payer", "L’achat se fait ailleurs, par le lien du beatmaker"] },
            ]}
          />
          <p>Tu veux beaucoup de choix, ou un beatmaker précis ? BeatStars est meilleur que nous. Tu veux un seul beat, avec une licence en français ? Commence ici.</p>
          <p>SoundClick revient aussi quand on pose la question à une IA. On ne l’a pas testé, donc il n’est pas dans le tableau.</p>
          <p>
            Tu pars vraiment de zéro ? Lis d’abord <GuideLink href="/web/guides/instrus-premier-morceau">par où commencer un premier morceau</GuideLink>.
          </p>
        </>
      ),
    },
    ...(drill.rows.length
      ? [
          {
            title: "Des beats drill à écouter",
            body: (
              <>
                <GuideTable caption="Des beats drill du catalogue Beatmakerz" head={["Prod", "Genre", "Tempo", "Prix"]} rows={drill.rows} />
                <p>
                  Ouvre une fiche et lance l’extrait. Le reste est dans <GuideLink href={drill.href}>la drill du catalogue</GuideLink>.
                </p>
              </>
            ),
          },
        ]
      : []),
    {
      title: "Quel tempo choisir ?",
      body: (
        <>
          <p>La drill tourne le plus souvent autour de 140 BPM. À l’oreille, elle paraît deux fois plus lente, parce que la caisse claire tombe rarement. Tu peux donc poser calmement, ou doubler le débit.</p>
          <p>Pour un premier son, commence calmement. Rappe un couplet sur l’extrait : si tu manques d’air avant la fin, coupe des mots ou prends un beat plus lent.</p>
          <p>
            Dans <GuideLink href="/web/catalogue">le catalogue</GuideLink>, règle le tempo sur « 140 + BPM ». Regarde aussi « 120–140 BPM » : un beat à 138 ira tout aussi bien.
          </p>
        </>
      ),
    },
    {
      title: "Que faut-il écouter dans les basses ?",
      body: (
        <>
          <p>En drill, la basse (la 808) mène le morceau autant que la mélodie. Écoute-la seule, sans penser au reste.</p>
          <GuidePoints
            items={[
              { label: "Le glissé.", text: "La basse passe d’une note à l’autre sans coupure. Tu dois entendre où elle arrive, pas un grondement." },
              { label: "La note.", text: "Fredonne la basse. Si tu n’y arrives pas, ton refrain aura du mal à tomber juste." },
              { label: "Les silences.", text: "Si chaque temps est rempli, tu n’auras nulle part où respirer." },
              { label: "Le petit haut-parleur.", text: "Sur un téléphone, tu dois encore deviner la basse. Sinon, le morceau sonnera vide." },
            ]}
          />
        </>
      ),
    },
    {
      title: "Quelle licence prendre ?",
      body: (
        <>
          <GuideTable
            caption="Quelle licence pour un premier son drill"
            head={["Ton projet", "La licence", "Pourquoi"]}
            rows={[
              { name: "Un freestyle sur les réseaux", cells: ["Non exclusive", "Même sans gagner d’argent, il te faut l’accord du beatmaker"] },
              { name: "Un premier single", cells: ["Non exclusive, streaming compris", "D’autres auront le même beat : pour débuter, c’est rarement grave"] },
              { name: "Un single avec son clip", cells: ["Non exclusive, streaming et clips", "La vidéo doit être citée, elle aussi"] },
              { name: "Un titre que tu veux seul", cells: ["Exclusive, ou une prod sur mesure", "Plus cher : garde ça pour un morceau qui compte"] },
            ]}
          />
          <p>
            Chez nous, la licence du catalogue couvre le streaming, les clips et la scène. Pour aller plus loin : <GuideLink href="/web/guides/licence-exclusive-ou-non">exclusive ou non exclusive</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Quoi vérifier avant de payer ?",
      body: (
        <GuidePoints
          items={[
            { label: "Le sample.", text: "Beaucoup de beats drill reprennent un tube connu. Celui qui te vend le beat ne peut pas te donner les droits d’un tube qui n’est pas à lui : demande d’où vient la mélodie." },
            { label: "Le tag.", text: "C’est la voix qui dit le nom du beatmaker. Demande si elle disparaît du fichier que tu achètes." },
            { label: "Le format.", text: "Prends le WAV pour enregistrer. Les pistes séparées peuvent attendre ton deuxième son." },
            { label: "Ton texte.", text: "Écris au moins un couplet sur l’extrait avant de sortir la carte. Un beat acheté sans texte reste souvent dans un dossier." },
          ]}
        />
      ),
    },
  ];

  const faq: FaqItem[] = [
    {
      q: "Combien coûte un beat drill ?",
      a: `${beatPrice ? `Chez Beatmakerz, ${beatPrice}, sans abonnement.` : "Chez Beatmakerz, le prix est affiché sur chaque fiche, sans abonnement."} Ailleurs, chaque vendeur fixe le sien.`,
    },
    { q: "Drill UK, New York ou française : laquelle pour débuter ?", a: "Celle que tu écoutes déjà. Tu connais ses placements sans y penser, et ça s’entend quand tu poses." },
    { q: "Je peux poser sur un beat drill gratuit ?", a: "Pour t’entraîner chez toi, oui. Pour publier le morceau, il te faut l’accord écrit du beatmaker, même s’il ne rapporte rien." },
    { q: "Je dois déposer mon morceau sur copyright.gov ?", a: "Pas pour être protégé en France : tes droits naissent dès que tu crées le morceau (article L111-1 du Code de la propriété intellectuelle). Ce site est celui du bureau américain, et il ne remplace pas la licence du beat." },
    { q: "Un autre rappeur peut sortir un son sur mon beat ?", a: "Oui, si ta licence n’est pas exclusive. Ton texte et ta voix restent à toi." },
  ];

  return (
    <GuidePage
      page={PAGES.guideDrill}
      title="Où acheter un beat drill pour un premier son ?"
      answer="Achète ton premier beat drill à l’unité : sur Beatmakerz, en français et en euros, ou sur BeatStars et Airbit pour le choix. Une licence non exclusive suffit, si elle autorise le streaming."
      brief={[
        "Où : à l’unité, sans abonnement, tant que tu n’as qu’un morceau à sortir.",
        "Quoi écouter : un tempo autour de 140 BPM, une basse qui glisse et des silences pour ta voix.",
        "Quelle licence : non exclusive, avec le streaming et les clips écrits dedans.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des beats drill. On dit aussi quand un autre site est meilleur. On n’a pas relevé les prix des autres : lis-les chez eux avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos beats drill, leur tempo et leur prix." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "ce que permet la licence." },
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "articles L111-1 (tes droits sur ton morceau) et L122-4 (l’accord de l’auteur)." },
        { href: "https://www.beatstars.com", label: "BeatStars", note: "le site officiel, pour le prix et la licence de chaque vendeur." },
        { href: "https://airbit.com", label: "Airbit", note: "le site officiel, pour la même chose." },
      ]}
    />
  );
}
