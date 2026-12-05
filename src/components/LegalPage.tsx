import Link from "next/link";
import { RevealLines } from "@/components/fx/Reveal";
import { Tag } from "@/components/fx/Scramble";
import { LEGAL } from "@/lib/site";
import { cn } from "@/lib/cn";
import { LegalToc, type TocItem } from "./LegalToc";

export type LegalSection = { title: string; content: string | string[]; link?: { href: string; label: string } };

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Le numéro affiché d'une section. Si le texte numérote déjà ses articles (« 3. Prix »), on garde
 * ses numéros (« 03 ») et ce qui précède (préambule) prend « § » ; sinon, on numérote dans l'ordre.
 */
function numbering(sections: LegalSection[]): (LegalSection & TocItem)[] {
  const numbered = sections.some((s) => /^\d+\.\s/.test(s.title));
  return sections.map((s, i) => {
    const m = s.title.match(/^(\d+)\.\s*(.+)$/);
    const head = numbered ? (m ? { n: two(Number(m[1])), label: m[2] ?? s.title } : { n: "§", label: s.title }) : { n: two(i + 1), label: s.title };
    return { ...s, ...head, id: `section-${i + 1}` };
  });
}

/** Mise en page commune des textes légaux : titre en grand, sommaire collant à gauche, texte long et lisible à droite. */
export function LegalPage({ title, updated, current, sections }: { title: string; updated?: string; current: string; sections: LegalSection[] }) {
  const rows = numbering(sections);
  const items: TocItem[] = rows.map(({ id, n, label }) => ({ id, n, label }));
  const words = sections.reduce((sum, s) => sum + [s.content].flat().join(" ").split(/\s+/).length, 0);
  const minutes = Math.max(1, Math.round(words / 230));

  return (
    <div className="container-site pt-8 sm:pt-16">
      <Tag className="eyebrow">Informations légales</Tag>
      <RevealLines lines={[title]} className="mt-6 max-w-5xl text-[clamp(44px,6.6vw,96px)] font-medium leading-[0.92] tracking-[-0.05em] [overflow-wrap:break-word]" />

      <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-y border-line py-4 font-mono text-[11px] uppercase tracking-[0.14em] sm:mt-16">
        {updated && <Meta k="Mise à jour" v={updated} />}
        <Meta k="Sections" v={two(sections.length)} />
        <Meta k="Lecture" v={`${minutes} min`} />
      </dl>

      <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
        <div className="min-w-0">
          <LegalToc items={items} current={current} />
        </div>
        <article className="min-w-0 max-w-[720px]">
          {rows.map((s, i) => (
            <section key={s.id} id={s.id} className={cn("scroll-mt-28 border-line py-10 sm:py-12", i > 0 && "border-t")}>
              <p className="font-mono text-[12px] tracking-[0.14em] text-accent">{s.n}</p>
              <h2 className="mt-3 text-[clamp(24px,2.4vw,30px)] font-medium leading-tight tracking-[-0.025em]">{s.label}</h2>
              <div className="mt-5 text-[16px] leading-[1.75] text-fg-muted sm:text-[17px]">
                {typeof s.content === "string" ? (
                  <p>{s.content}</p>
                ) : (
                  <ul className="space-y-2.5">
                    {s.content.map((c) => (
                      <li key={c} className="grid grid-cols-[1.25rem_1fr]">
                        <span aria-hidden="true" className="text-fg-faint">
                          —
                        </span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.link && (
                  <p className="mt-5">
                    <Link href={s.link.href} className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent">
                      [ {s.link.label} ]
                    </Link>
                  </p>
                )}
              </div>
            </section>
          ))}

          {/* Au téléphone, les autres textes viennent après la lecture. */}
          <nav aria-label="Autres textes légaux" className="border-t border-line pt-10 lg:hidden">
            <p className="eyebrow">[ Autres textes ]</p>
            <ul className="mt-3 space-y-1">
              {LEGAL.filter((l) => l.href !== current).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg">
                    [ {l.label} ]
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </div>
    </div>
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
