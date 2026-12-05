import { FadeUp, RevealLines } from "@/components/fx/Reveal";
import { Tag } from "@/components/fx/Scramble";

/**
 * Une page d'issue (paiement reçu, annulé, brief envoyé, page introuvable) : le fait en très grand,
 * l'explication dessous, les suites possibles en pilules. Rien d'autre : c'est la seule chose à lire.
 */
export function StatusPage({ tag, lines, text, children, aside }: { tag: string; lines: string[]; text: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="container-site pb-4 pt-10 sm:pt-20">
      <Tag className="eyebrow">{tag}</Tag>
      <RevealLines lines={lines} className="mt-6 text-[clamp(56px,11vw,168px)] font-medium leading-[0.86] tracking-[-0.055em] [overflow-wrap:anywhere]" />
      <div className="mt-12 grid gap-10 border-t border-line pt-8 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16">
        <FadeUp>
          <div className="max-w-xl text-[20px] leading-[1.4] tracking-[-0.015em] sm:text-[22px]">{text}</div>
          {children && <div className="mt-8 flex flex-wrap gap-2">{children}</div>}
        </FadeUp>
        {aside && (
          <FadeUp delay={0.15} className="lg:justify-self-end">
            {aside}
          </FadeUp>
        )}
      </div>
    </section>
  );
}
