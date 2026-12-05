import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Les pilules de l'accueil, partout : texte mono en capitales, entre crochets dans le libellé.
 * solid : l'action principale (une par écran) ; accent : acheter ; line : action secondaire ; ink : sur la bande claire.
 */
export type PillTone = "solid" | "accent" | "soft" | "line" | "ink";

const BASE =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform,opacity] duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";
const SIZES = { md: "h-11 px-5 text-[11px]", lg: "h-14 px-4 text-[11px] sm:px-7 sm:text-[12px]" } as const;
const TONES: Record<PillTone, string> = {
  solid: "bg-fg text-ink hover:bg-white/85",
  accent: "bg-accent text-white hover:bg-accent/85",
  soft: "bg-accent-soft text-accent hover:bg-accent/25",
  line: "border border-line-strong text-fg hover:bg-white/[0.06]",
  ink: "bg-ink text-white hover:bg-ink/85",
};

export const pill = (tone: PillTone = "solid", className?: string, size: keyof typeof SIZES = "md") => cn(BASE, SIZES[size], TONES[tone], className);

/** Lien mono entre crochets, avec sa flèche : « [ Tout le catalogue ] ↗ ». */
export function BracketLink({ href, children, className, arrow = true, onClick }: { href: string; children: string; className?: string; arrow?: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-fg sm:min-h-0", className)}
    >
      [ {children} ]
      {arrow && <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  );
}
