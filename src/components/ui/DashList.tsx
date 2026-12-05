import { cn } from "@/lib/cn";

/** Liste mono à tirets, celle des offres de l'accueil : ce qu'on reçoit, ce qui rassure. */
export function DashList({ items, className, tone = "muted" }: { items: React.ReactNode[]; className?: string; tone?: "muted" | "ink" }) {
  return (
    <ul className={cn("space-y-2.5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em]", tone === "ink" ? "text-ink/60" : "text-fg-muted", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden="true">—</span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
