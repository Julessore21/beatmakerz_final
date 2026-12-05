import { ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/** Questions et réponses repliées : une ligne par question, la réponse s'ouvre en dessous. « lg » : la page FAQ. */
export function Accordion({ items, size = "md" }: { items: { q: string; a: React.ReactNode }[]; size?: "md" | "lg" }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <details key={it.q} className="group">
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-6 font-medium [&::-webkit-details-marker]:hidden",
              size === "lg" ? "py-6 text-[18px] tracking-[-0.01em] transition-colors hover:text-fg sm:text-[20px]" : "py-5 text-[16px]",
            )}
          >
            {it.q}
            {size === "lg" ? (
              <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-fg group-open:text-ink">
                <Plus className="h-4 w-4" />
              </span>
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-fg-faint transition-transform duration-200 group-open:rotate-180" />
            )}
          </summary>
          <div className={cn("-mt-1 max-w-prose leading-7 text-fg-muted", size === "lg" ? "pb-8 pr-12 text-[16px]" : "pb-6 text-[15px]")}>{it.a}</div>
        </details>
      ))}
    </div>
  );
}
