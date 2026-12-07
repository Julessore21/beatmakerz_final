"use client";

import { useId } from "react";
import { FORMAT_LABEL } from "@/lib/catalog";
import { setFormat, useFormat, type FileFormat } from "@/lib/useFormat";
import { cn } from "@/lib/cn";

/** Ce que chaque format change pour l'artiste. Jamais de promesse de qualité : un WAV fait à partir d'un MP3 sonne pareil. */
const CHOICES: { id: FileFormat; use: string; detail: string }[] = [
  { id: "mp3", use: "Pour poser", detail: "Fichier léger" },
  { id: "wav", use: "Pour le studio", detail: "16 bits" },
];

/** Le choix du format sur la fiche d'une prod : deux cartes, le même prix. */
export function FormatPicker({ className }: { className?: string }) {
  const format = useFormat();
  const name = useId();
  return (
    <fieldset className={className}>
      <legend className="eyebrow mb-3">[ Ton format ]</legend>
      <div className="grid grid-cols-2 gap-2">
        {CHOICES.map((c) => {
          const on = format === c.id;
          return (
            <label
              key={c.id}
              className={cn(
                "relative cursor-pointer rounded-[20px] border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent sm:p-5",
                on ? "border-accent bg-accent-soft" : "border-line hover:border-line-strong",
              )}
            >
              <input type="radio" name={name} value={c.id} checked={on} onChange={() => setFormat(c.id)} className="sr-only" />
              <span className="flex items-center justify-between">
                <span className="text-[26px] font-medium leading-none tracking-[-0.04em] text-fg">{FORMAT_LABEL[c.id]}</span>
                <span aria-hidden="true" className={cn("grid h-4 w-4 place-items-center rounded-full border transition-colors", on ? "border-accent" : "border-line-strong")}>
                  <span className={cn("h-2 w-2 rounded-full bg-accent transition-transform duration-150", on ? "scale-100" : "scale-0")} />
                </span>
              </span>
              <span className={cn("mt-4 block text-[14px] leading-snug", on ? "text-fg" : "text-fg-muted")}>{c.use}</span>
              <span className="mt-1 block text-[13px] leading-snug text-fg-faint">{c.detail}</span>
            </label>
          );
        })}
      </div>
      <p className="mt-3 text-[13px] text-fg-faint">Même prix, et l’autre reste dans ton compte.</p>
    </fieldset>
  );
}
