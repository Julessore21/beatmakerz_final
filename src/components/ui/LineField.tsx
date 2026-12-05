import { cn } from "@/lib/cn";

/**
 * Un champ de formulaire façon fiche : le libellé en mono, la saisie en grand sur une simple ligne
 * (classe .field-line). Le libellé enveloppe le champ : un clic dessus y met le curseur.
 */
export function LineField({ label, hint, n, className, children }: { label: string; hint?: string; n?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-fg-muted">
          {n && <span className="text-fg-faint">{n} — </span>}
          {label}
        </span>
        {hint && <span className="text-right text-fg-faint">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

/** Le message qui bloque un envoi : lu par les lecteurs d'écran dès qu'il apparaît. */
export function FormError({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p role="alert" className={cn("border-l-2 border-accent bg-accent-soft/40 py-3 pl-4 pr-3 text-[15px] leading-relaxed text-fg", className)}>
      {children}
    </p>
  );
}
