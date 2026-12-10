"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Une colonne du pied de page. Au téléphone, repliée sous son titre (le pied de page tenait trois écrans) ;
 * à partir de « sm », toujours ouverte. Les liens restent dans le HTML : les moteurs les lisent.
 */
export function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-white/25 sm:border-0">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-[56px] w-full items-center justify-between gap-6 uppercase sm:hidden"
        >
          {title}
          <Plus aria-hidden="true" className={cn("h-4 w-4 shrink-0 transition-transform duration-300", open && "rotate-45")} />
        </button>
        <span className="hidden sm:inline">{title}</span>
      </p>
      <div id={id} className={cn("flex-col items-start gap-y-2.5 pb-5 sm:mt-4 sm:flex sm:pb-0", open ? "flex" : "hidden")}>
        {children}
      </div>
    </div>
  );
}
