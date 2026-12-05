import Link from "next/link";
import { SITE } from "@/lib/site";
import { Accordion } from "@/components/ui/Accordion";
import { RevealLines } from "@/components/fx/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";

const GROUPS: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    title: "Acheter une prod",
    items: [
      { q: "Qu’est-ce que je reçois après l’achat ?", a: "Le fichier MP3 de la prod, et le WAV quand la prod en a un (c’est indiqué sur sa fiche). Ils sont à télécharger dans ton compte dès que le paiement est validé." },
      { q: "Je dois créer un compte ?", a: "Seulement au moment de payer. Tu peux écouter et remplir ton panier sans compte ; il te suit quand tu te connectes." },
      { q: "Quels moyens de paiement ?", a: "La carte bancaire (Visa, Mastercard, American Express) via Stripe, notre prestataire de paiement sécurisé. Nous ne voyons jamais tes données bancaires." },
      { q: "Je peux écouter avant d’acheter ?", a: "Oui, chaque prod a son extrait. Lance-le depuis le catalogue ou sa fiche : le lecteur te suit sur tout le site." },
      { q: "Je n’arrive pas à télécharger mon fichier.", a: <>Chaque clic sur « MP3 » ou « WAV » dans ton compte crée un lien valable quelques minutes. Si ça bloque encore, écris-nous à <a className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</> },
    ],
  },
  {
    title: "La licence",
    items: [
      { q: "Je peux sortir mon morceau sur les plateformes ?", a: "Oui. La licence permet l’usage personnel et commercial : streaming, clips, scène." },
      { q: "La prod est exclusive ?", a: "Non, la licence du catalogue n’est pas exclusive : d’autres artistes peuvent acheter la même prod. Tu veux une exclusivité ? Demande une prod sur mesure, ou écris-nous pour une prod du catalogue." },
      { q: "Je peux revendre la prod ?", a: "Non. La revente ou la redistribution de la prod elle-même est interdite, quelle que soit la licence." },
    ],
  },
  {
    title: "Prod sur mesure",
    items: [
      { q: "Comment ça marche ?", a: "Tu remplis un court brief (genre, ambiance, tempo, références), tu paies, et on compose ta prod. On te recontacte par mail pour la suite et la livraison." },
      { q: "Qu’est-ce qui change avec une prod sur mesure ?", a: "Elle est exclusive : elle n’est vendue qu’à toi, n’est jamais remise en vente sur le site, et tu reçois un contrat de cession." },
    ],
  },
  {
    title: "Remboursement",
    items: [
      { q: "Je peux être remboursé ?", a: <>Les fichiers étant livrés tout de suite, le droit de rétractation prend fin au premier téléchargement (tu l’acceptes en cochant la case avant de payer). En cas de problème technique avéré avec un fichier, écris-nous. Détails sur la page <Link className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent" href="/web/retractation">rétractation</Link>.</> },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        tag="Aide"
        wide
        lines={["Questions", "fréquentes."]}
        text={
          <p>
            Tout ce qu’il faut savoir <span className="text-fg-faint">avant et après l’achat.</span>
          </p>
        }
        aside={
          <nav aria-label="Thèmes" className="mt-8 border-t border-line pt-6">
            <ol className="space-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
              {GROUPS.map((g, i) => (
                <li key={g.title}>
                  <a href={`#${slug(g.title)}`} className="group inline-flex min-h-[36px] items-center gap-3 text-fg-muted transition-colors hover:text-fg">
                    <span className="text-fg-faint">{two(i + 1)}</span>
                    {g.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <div className="container-site space-y-20 pt-20 sm:space-y-28 sm:pt-32">
        {GROUPS.map((g, i) => (
          <section key={g.title} id={slug(g.title)} className="grid scroll-mt-28 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
                {two(i + 1)} / {two(GROUPS.length)}
              </p>
              <h2 className="mt-4 text-[clamp(32px,3.6vw,48px)] font-medium leading-[1] tracking-[-0.04em]">{g.title}</h2>
            </div>
            <Accordion items={g.items} size="lg" />
          </section>
        ))}
      </div>

      {/* La bande claire de l'accueil : la question qui reste. */}
      <section className="-mb-32 mt-28 bg-[#F2F2F0] text-ink sm:mt-40">
        <div className="container-site grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <RevealLines as="h2" lines={["Pas trouvé", "ta réponse ?"]} className="text-[clamp(44px,6.4vw,96px)] font-medium leading-[0.92] tracking-[-0.05em]" />
          <div className="lg:justify-self-end lg:pb-3">
            <p className="max-w-sm text-[17px] leading-relaxed text-ink/60">On répond par mail, en général dans la journée.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/web/contact" className={pill("ink")}>
                [ Nous écrire ]
              </Link>
              <a href={`mailto:${SITE.email}`} className="font-mono text-[12px] tracking-[0.04em] text-ink/70 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const two = (n: number) => String(n).padStart(2, "0");
const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
