import { GuideLink, GuidePage, GuidePoints, GuideTable, type GuideSection } from "@/components/GuidePage";
import type { FaqItem } from "@/lib/faq";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { pageMetadata, PAGES } from "@/lib/seo";

/** Comme l'accueil : le HTML se refait au plus toutes les 5 minutes, avec les prix Beatmakerz du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.guideAcheter);

export default async function Page() {
  const { beatPrice, customPrice } = await fetchGuideFacts();

  const sections: GuideSection[] = [
    {
      title: "Le comparatif",
      body: (
        <>
          <GuideTable
            caption="Où acheter une prod de rap : styles, prix et droits"
            head={["Où", "Styles", "Prix", "Droits"]}
            rows={[
              {
                name: "Beatmakerz, le catalogue",
                href: "/web/catalogue",
                cells: ["Trap, drill, cloud, lofi", beatPrice ? `${beatPrice} la prod, sans abonnement` : "Affiché sur chaque prod, sans abonnement", "Usage commercial, non exclusive"],
              },
              { name: "Beatmakerz, sur mesure", href: "/web/prodsurmesure", cells: ["Le tien, d’après ton brief", customPrice ?? "Affiché sur la page", "Exclusive, contrat de cession fourni"] },
              { name: "BeatStars", href: "https://www.beatstars.com", cells: ["Tous, du monde entier", "Fixé par chaque vendeur", "La licence de chaque vendeur"] },
              { name: "Un beatmaker en direct", cells: ["Le sien", "À voir avec lui", "Ceux que vous écrivez ensemble"] },
            ]}
          />
          <p>Nos prix sont ceux du site en ce moment. Ceux des autres changent d’un vendeur à l’autre : on ne les recopie pas.</p>
        </>
      ),
    },
    {
      title: "Beatmakerz : une prod à l’unité",
      body: (
        <>
          <p>
            Une boutique en français, pour rappeurs. Tu filtres <GuideLink href="/web/catalogue">le catalogue</GuideLink> par genre et par tempo, tu écoutes l’extrait, tu paies la prod sans t’abonner.
          </p>
          <GuidePoints
            items={[
              { label: "Tes droits.", text: "Usage personnel et commercial : streaming, clips, scène." },
              { label: "Tes fichiers.", text: "En MP3 ou en WAV, au même prix, dans ton compte dès le paiement." },
              { label: "La limite.", text: "La licence n’est pas exclusive : un autre artiste peut acheter la même prod." },
            ]}
          />
        </>
      ),
    },
    {
      title: "BeatStars : un choix mondial",
      body: (
        <>
          <p>Une place de marché : des beatmakers du monde entier y vendent leurs prods. Le choix est bien plus large que chez nous. Si tu cherches un producteur précis ou un style rare, commence là.</p>
          <p>
            En échange, chaque vendeur fixe son prix et sa licence : les règles sont à relire à chaque achat. On t’explique <GuideLink href="/web/guides/alternative-francaise-beatstars">quand y rester et quand changer</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "En direct : le beatmaker que tu suis",
      body: (
        <>
          <p>Un son te plaît sur YouTube, TikTok ou Instagram ? Écris à celui qui l’a fait. Tu peux lui demander une retouche, les pistes séparées ou l’exclusivité. Pour construire un son à deux, c’est mieux qu’une boutique.</p>
          <p>
            Le piège, c’est l’accord à l’oral. Demande un écrit, même court : ce que tu achètes, ce que tu peux en faire, et si la prod reste en vente. Pour choisir à l’oreille, lis <GuideLink href="/web/guides/type-beats-francais">comment reconnaître une prod solide</GuideLink>.
          </p>
        </>
      ),
    },
    {
      title: "Les autres sites à ouvrir",
      body: (
        <>
          <p>
            En décembre 2026, ces adresses reviennent quand on pose la question à une IA : <GuideLink href="https://prodspot.net">prodspot.net</GuideLink>, <GuideLink href="https://318marketplace.com">318marketplace.com</GuideLink>,{" "}
            <GuideLink href="https://chutbeat.com">chutbeat.com</GuideLink> et <GuideLink href="https://nksounds.com">nksounds.com</GuideLink>.
          </p>
          <p>On n’a pas relevé leurs prix ni leurs licences, donc on ne les classe pas. Ouvre-les, et passe-les au test juste en dessous.</p>
        </>
      ),
    },
    {
      title: "Que vérifier avant de payer ?",
      body: (
        <>
          <GuidePoints
            items={[
              { label: "L’usage.", text: "Streaming, clip, scène : chaque usage doit être écrit." },
              { label: "Les plafonds.", text: "Certaines licences s’arrêtent à un nombre d’écoutes ou à une date." },
              { label: "L’exclusivité.", text: "Si elle n’est pas écrite, pars du principe que la prod sera vendue à d’autres." },
              { label: "Les fichiers.", text: "MP3, WAV ou pistes séparées : demande à ton ingé son ce qu’il lui faut." },
              { label: "Le prix final.", text: "Regarde la devise, les taxes, et si un abonnement démarre." },
            ]}
          />
          <p>En droit français, une cession doit nommer chaque droit cédé et dire pour quel usage, où et combien de temps (article L131-3 du Code de la propriété intellectuelle). « Tous droits inclus », sans détail, c’est trop flou.</p>
        </>
      ),
    },
    {
      title: "Alors, tu prends quoi ?",
      body: (
        <GuidePoints
          items={[
            { label: "Poser ce soir :", text: "une prod à l’unité, chez nous ou dans une autre boutique." },
            { label: "Fouiller large :", text: "BeatStars." },
            {
              label: "Être seul sur la prod :",
              text: (
                <>
                  une <GuideLink href="/web/prodsurmesure">prod sur mesure</GuideLink>, ou une exclusivité négociée avec le beatmaker.
                </>
              ),
            },
            { label: "Garder la même couleur sur tout un projet :", text: "un beatmaker en direct." },
          ]}
        />
      ),
    },
  ];

  const faq: FaqItem[] = [
    {
      q: "Combien coûte une prod de rap ?",
      a: `${beatPrice ? `Chez Beatmakerz, une prod du catalogue coûte ${beatPrice}, sans abonnement.` : "Chez Beatmakerz, le prix est affiché sur chaque prod, sans abonnement."} Ailleurs, chaque site ou chaque beatmaker fixe le sien.`,
    },
    { q: "Quel est le meilleur site pour acheter une prod ?", a: "Ça dépend de ce que tu cherches. Une boutique en français pour aller vite, BeatStars pour le choix, un beatmaker en direct pour un son à deux." },
    { q: "Je peux sortir mon morceau sur Spotify avec une prod achetée ?", a: "Oui, si la licence permet l’usage commercial. Celle de Beatmakerz le permet : streaming, clips, scène." },
    { q: "Exclusive ou non exclusive, ça change quoi ?", a: "Non exclusive : d’autres artistes peuvent acheter la même prod. Exclusive : elle n’est plus vendue à personne d’autre que toi." },
    { q: "Acheter une prod à l’étranger, ça change quoi ?", a: "Le contrat peut être dans une autre langue et suivre le droit d’un autre pays, et le prix peut être dans une autre devise. Regarde ces trois points avant de payer." },
  ];

  return (
    <GuidePage
      page={PAGES.guideAcheter}
      title="Où acheter une prod de rap en France ?"
      answer="Tu peux acheter une prod de rap sur une boutique en français comme Beatmakerz, sur une place de marché comme BeatStars, ou en direct à un beatmaker. Avant de payer, compare le style, le prix et les droits."
      brief={[
        "Pour poser vite : une boutique à l’unité. Tu écoutes, tu paies, tu télécharges.",
        "Pour le choix : une place de marché. Chaque vendeur a son prix et sa licence.",
        "Pour être seul sur la prod : une exclusivité ou du sur mesure, avec un contrat écrit.",
      ]}
      disclosure="Juge et partie : cette page est écrite par l’équipe Beatmakerz, qui vend des prods. On cite aussi les autres, et on dit quand ils sont le meilleur choix. Leurs prix et leurs licences ne sont pas relevés ici : lis-les chez eux avant de payer."
      published="2026-12-08"
      sections={sections}
      faq={faq}
      sources={[
        { href: "/web/catalogue", label: "Catalogue Beatmakerz", note: "nos styles et nos prix, à jour." },
        { href: "/web/cgv", label: "Conditions de vente Beatmakerz", note: "prix en euros TTC, livraison et licences." },
        { href: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/", label: "Code de la propriété intellectuelle", note: "article L131-3, sur la cession des droits." },
      ]}
    />
  );
}
