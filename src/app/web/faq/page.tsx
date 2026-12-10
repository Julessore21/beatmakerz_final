import Link from "next/link";
import { FAQ_GROUPS, type FaqItem } from "@/lib/faq";
import { faqGraph } from "@/lib/jsonld";
import { GUIDES_LICENCE, SITE } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { RevealLines } from "@/components/fx/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";

/** Une réponse telle qu'affichée : son passage lié devient un lien (adresse mail ou page du site). */
function answer(it: FaqItem): React.ReactNode {
  if (!it.link) return it.a;
  const at = it.a.lastIndexOf(it.link.label);
  if (at < 0) return it.a;
  const cls = "text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent";
  const linked = it.link.href.startsWith("/") ? (
    <Link className={cls} href={it.link.href}>
      {it.link.label}
    </Link>
  ) : (
    <a className={cls} href={it.link.href}>
      {it.link.label}
    </a>
  );
  return (
    <>
      {it.a.slice(0, at)}
      {linked}
      {it.a.slice(at + it.link.label.length)}
    </>
  );
}

const GROUPS = FAQ_GROUPS.map((g) => ({ title: g.title, items: g.items.map((it) => ({ q: it.q, a: answer(it) })) }));

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqGraph(FAQ_GROUPS.flatMap((g) => g.items))} />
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

      <GuideLinks title="Licences et prix" guides={GUIDES_LICENCE} all className="container-site mt-20 sm:mt-32" />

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
