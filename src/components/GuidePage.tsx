import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LegalToc, type TocItem } from "@/components/LegalToc";
import { RevealLines } from "@/components/fx/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { pill } from "@/components/ui/Pill";
import { cn } from "@/lib/cn";
import type { FaqItem } from "@/lib/faq";
import { guideArticleGraph } from "@/lib/jsonld";
import type { PageSeo } from "@/lib/seo";
import { GUIDES, GUIDES_PAGE, guidesNear } from "@/lib/site";

export type GuideSection = { title: string; body: React.ReactNode };
export type GuideSource = { href: string; label: string; note: string };

const two = (n: number) => String(n).padStart(2, "0");
const longDate = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Mise en page commune des guides, celle des textes longs du site : la question en grand, la réponse juste dessous,
 * « En bref », puis le sommaire collant à gauche et la lecture à droite (sections, questions, sources).
 */
export function GuidePage({
  page,
  title,
  answer,
  brief,
  disclosure,
  published,
  sections,
  faq,
  sources,
}: {
  page: PageSeo;
  /** Le H1 : la question, mot pour mot. */
  title: string;
  /** La réponse en une ou deux phrases, qu'une IA peut citer telle quelle. */
  answer: string;
  brief: string[];
  /** Qui écrit, et ce qu'on n'a pas pu vérifier (« juge et partie »). */
  disclosure: string;
  /** Date de mise en ligne (AAAA-MM-JJ). */
  published: string;
  sections: GuideSection[];
  faq: FaqItem[];
  sources: GuideSource[];
}) {
  const crumb = GUIDES.find((g) => g.href === page.path)?.label ?? title;
  const others = guidesNear(page.path);
  const all: GuideSection[] = [
    ...sections,
    {
      title: "Questions fréquentes",
      body: (
        <div className="text-fg">
          <Accordion items={faq} />
        </div>
      ),
    },
    {
      title: "Sources",
      body: (
        <GuideList
          items={sources.map((s) => (
            <span key={s.href}>
              <GuideLink href={s.href}>{s.label}</GuideLink> : {s.note}
            </span>
          ))}
        />
      ),
    },
  ];
  const rows = all.map((s, i) => ({ ...s, id: `section-${i + 1}`, n: two(i + 1) }));
  const items: TocItem[] = rows.map((s) => ({ id: s.id, n: s.n, label: s.title }));

  return (
    <>
      <JsonLd data={guideArticleGraph({ page, headline: title, crumb, published, faq })} />
      <div className="container-site pt-4 sm:pt-12">
        <nav aria-label="Fil d’Ariane">
          <ol className="flex flex-wrap items-center gap-x-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
            <li>
              <Link href="/" className="inline-flex min-h-[44px] items-center text-fg-muted transition-colors hover:text-fg">
                [ Accueil ]
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={GUIDES_PAGE} className="inline-flex min-h-[44px] items-center text-fg-muted transition-colors hover:text-fg">
                [ Guides ]
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>

        {/* Espace insécable : le « ? » ne passe jamais seul à la ligne. */}
        <RevealLines lines={[title.replace(" ?", "\u00a0?")]} className="mt-4 max-w-5xl text-[clamp(40px,5.8vw,84px)] font-medium leading-[0.95] tracking-[-0.05em] [overflow-wrap:break-word]" />
        <p className="mt-8 max-w-3xl text-[20px] leading-[1.4] tracking-[-0.015em] sm:text-[24px]">{answer}</p>

        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-y border-line py-4 font-mono text-[11px] uppercase tracking-[0.14em] sm:mt-14">
          <Meta k="Mise à jour" v={longDate(page.updated)} />
          <Meta k="Écrit par" v="L’équipe Beatmakerz" />
        </dl>

        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <LegalToc items={items} current={page.path} links={others} linksLabel="À lire aussi" />
          </div>
          <article className="min-w-0 max-w-[720px]">
            <p className="border-l-2 border-accent py-1 pl-4 text-[15px] leading-relaxed text-fg-muted">{disclosure}</p>

            <section className="mt-8 rounded-[28px] border border-line-strong bg-ink-800 p-6 sm:p-8">
              <h2 className="eyebrow">[ En bref ]</h2>
              <div className="mt-5 text-[16px] leading-relaxed sm:text-[17px]">
                <GuideList items={brief} />
              </div>
            </section>

            {rows.map((s, i) => (
              <section key={s.id} id={s.id} className={cn("scroll-mt-28 border-line py-10 sm:py-12", i > 0 && "border-t")}>
                <p className="font-mono text-[12px] tracking-[0.14em] text-accent">{s.n}</p>
                <h2 className="mt-3 text-[clamp(24px,2.4vw,30px)] font-medium leading-tight tracking-[-0.025em]">{s.title}</h2>
                <div className="mt-5 space-y-5 text-[16px] leading-[1.75] text-fg-muted sm:text-[17px] [&_strong]:font-medium [&_strong]:text-fg">{s.body}</div>
              </section>
            ))}

            <div className="flex flex-wrap gap-2 border-t border-line pt-10">
              <Link href="/web/catalogue" className={pill("solid")}>
                [ Voir le catalogue ]
              </Link>
              <Link href="/web/prodsurmesure" className={pill("line")}>
                [ Prod sur mesure ]
              </Link>
            </div>

            <nav aria-label="À lire aussi" className="mt-12 border-t border-line pt-10">
              <p className="eyebrow">[ À lire aussi ]</p>
              <ul className="mt-4 space-y-1">
                {others.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="inline-flex min-h-[44px] items-center text-[18px] font-medium tracking-[-0.01em] underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent">
                      {g.question}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={GUIDES_PAGE} className="mt-6 inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-fg">
                [ Tous les guides ]
              </Link>
            </nav>
          </article>
        </div>
      </div>
    </>
  );
}

/** Le tableau d'un comparatif : il défile de côté au téléphone. La première colonne nomme (et lie) l'option. */
export function GuideTable({ caption, head, rows }: { caption: string; head: string[]; rows: { name: string; href?: string; cells: string[] }[] }) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto rounded-[20px] border border-line bg-ink-850">
      <table className="w-full min-w-[640px] border-collapse text-left text-[14px] leading-relaxed">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line-strong font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row" className="px-4 py-4 align-top font-medium text-fg">
                {r.href ? <GuideLink href={r.href}>{r.name}</GuideLink> : r.name}
              </th>
              {r.cells.map((c, i) => (
                <td key={i} className="px-4 py-4 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** La liste à tirets des textes longs. */
export function GuideList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-[1.25rem_1fr]">
          <span aria-hidden="true" className="text-fg-faint">
            —
          </span>
          <span className="min-w-0">{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** La même liste, chaque point ouvert par son mot-clé en clair. */
export function GuidePoints({ items }: { items: { label: string; text: React.ReactNode }[] }) {
  return (
    <GuideList
      items={items.map((it) => (
        <span key={it.label}>
          <strong>{it.label}</strong> {it.text}
        </span>
      ))}
    />
  );
}

/** Un lien dans le texte : une page du site, ou un autre site dans un nouvel onglet. */
export function GuideLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent";
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {children}
    </a>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-2">
      <dt className="text-fg-faint">{k} :</dt>
      <dd className="text-fg">{v}</dd>
    </div>
  );
}
