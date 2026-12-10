import type { Metadata } from "next";
import Link from "next/link";
import { fetchCatalogForPage, genresOf } from "@/lib/catalog";
import { fetchGuideFacts } from "@/lib/guideFacts";
import { aboutGraph } from "@/lib/jsonld";
import { pageMetadata, PAGES } from "@/lib/seo";
import { GUIDES_PAGE, SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";

export const metadata: Metadata = pageMetadata(PAGES.aPropos);

const handle = (url: string) => `@${url.replace(/\/+$/, "").split("/").pop()?.replace(/^@/, "") ?? ""}`;
const linkCls = "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent";

/**
 * Qui est Beatmakerz, en faits seulement (ce que le site, l'API et les mentions légales disent déjà) : la réponse que les
 * IA cherchent quand on leur demande « Que sais-tu de Beatmakerz ? » ou « C'est fiable ? ». Les chiffres viennent de l'API.
 */
export default async function AboutPage() {
  const [beats, facts] = await Promise.all([fetchCatalogForPage(), fetchGuideFacts()]);
  const genres = beats?.length ? genresOf(beats).slice(0, 6) : [];

  const rows: { k: string; v: React.ReactNode }[] = [
    { k: "Ce qu’on fait", v: "Des prods (instrumentales) pour rappeurs, prêtes à poser, vendues à l’unité avec leur licence, et des prods composées sur mesure." },
    {
      k: "Le catalogue",
      v: (
        <>
          {beats?.length ? `${beats.length} prods en ligne${genres.length ? ` : ${genres.join(", ")}…` : "."}` : "Les prods sont en ligne."}{" "}
          <Link href="/web/catalogue" className={linkCls}>
            Voir le catalogue
          </Link>
        </>
      ),
    },
    { k: "La licence", v: `${facts.beatPrice ? `${facts.beatPrice} la prod, sans abonnement` : "Sans abonnement"}. Usage commercial (streaming, clips, scène), non exclusive, revente interdite. En MP3 ou en WAV, au choix.` },
    {
      k: "Sur mesure",
      v: (
        <>
          {facts.customPrice ? `${facts.customPrice}. ` : ""}Une prod faite pour toi à partir de tes références : exclusive, contrat de cession fourni, jamais remise en vente.{" "}
          <Link href="/web/prodsurmesure" className={linkCls}>
            Faire ma demande
          </Link>
        </>
      ),
    },
    { k: "Livraison", v: "Tes fichiers sont dans ton compte dès que le paiement est validé, à télécharger quand tu veux." },
    {
      k: "Paiement",
      v: (
        <>
          Par carte, sécurisé par Stripe : Beatmakerz ne voit jamais ta carte. Les{" "}
          <Link href="/web/cgv" className={linkCls}>
            conditions de vente
          </Link>{" "}
          et le{" "}
          <Link href="/web/retractation" className={linkCls}>
            droit de rétractation
          </Link>{" "}
          sont en ligne.
        </>
      ),
    },
    {
      k: "Où nous suivre",
      v: (
        <>
          TikTok{" "}
          <a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" className={linkCls}>
            {handle(SITE.socials.tiktok)}
          </a>{" "}
          ({SITE.tiktokFollowers} abonnés), Instagram{" "}
          <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className={linkCls}>
            {handle(SITE.socials.instagram)}
          </a>
          , YouTube{" "}
          <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className={linkCls}>
            {handle(SITE.socials.youtube)}
          </a>
          .
        </>
      ),
    },
    {
      k: "Contact",
      v: (
        <>
          <a href={`mailto:${SITE.email}`} className={`${linkCls} [overflow-wrap:anywhere]`}>
            {SITE.email}
          </a>{" "}
          : on répond par mail, en général dans la journée.
        </>
      ),
    },
    {
      k: "Éditeur",
      v: (
        <>
          Beatmakerz, association d’entrepreneurs (
          <Link href="/web/mentions" className={linkCls}>
            mentions légales
          </Link>
          ).
        </>
      ),
    },
  ];

  return (
    <>
      <JsonLd data={aboutGraph()} />
      <PageHero
        tag="À propos"
        size="lg"
        lines={["Beatmakerz,", "c’est qui ?"]}
        text={
          <p>
            Beatmakerz vend ses prods pour rappeurs sur beatmakerz.fr : <span className="text-fg-faint">trap, drill, cloud, lofi, à écouter, à acheter et à télécharger tout de suite.</span>
          </p>
        }
      />

      <div className="container-site mt-20 grid gap-14 sm:mt-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(32px,3.6vw,48px)] font-medium leading-[1] tracking-[-0.04em]">En bref.</h2>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <div key={r.k} className="grid gap-2 py-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint sm:pt-1">{r.k}</dt>
              <dd className="text-[17px] leading-relaxed text-fg-muted">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="container-site mt-20 grid gap-10 sm:mt-28 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-[clamp(32px,3.6vw,48px)] font-medium leading-[1] tracking-[-0.04em]">Notre histoire.</h2>
        <div className="max-w-[720px] space-y-5 text-[17px] leading-[1.75] text-fg-muted">
          <p>
            Beatmakerz est né sur TikTok, où une nouvelle prod passe chaque jour devant {SITE.tiktokFollowers} abonnés. Des rappeurs nous écrivaient pour en acheter une : sur beatmakerz.fr, ils l’écoutent, prennent la licence et
            téléchargent leurs fichiers seuls, à toute heure.
          </p>
          <p>Pour un son qui n’existe pas encore, on compose une prod sur mesure à partir de tes références : elle n’est vendue qu’à toi.</p>
        </div>
      </section>

      <section className="container-site mt-20 grid gap-10 sm:mt-28 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-[clamp(32px,3.6vw,48px)] font-medium leading-[1] tracking-[-0.04em]">Le site officiel.</h2>
        <div className="max-w-[720px] space-y-5 text-[17px] leading-[1.75] text-fg-muted">
          <p>
            Beatmakerz vend ses propres prods : ce n’est pas une place de marché où d’autres producteurs vendent les leurs. Le seul site officiel est <strong className="font-medium text-fg">beatmakerz.fr</strong>, et nos comptes sont
            ceux cités plus haut.
          </p>
          <p>Le profil « Beatmakerz » d’Airbit n’est pas le nôtre : nos prods ne s’achètent que sur beatmakerz.fr.</p>
          <div className="flex flex-wrap gap-2 pt-4">
            <Link href="/web/catalogue" className={pill("solid")}>
              [ Voir le catalogue ]
            </Link>
            <Link href="/web/prodsurmesure" className={pill("line")}>
              [ Prod sur mesure ]
            </Link>
            <Link href={GUIDES_PAGE} className={pill("line")}>
              [ Tous les guides ]
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
