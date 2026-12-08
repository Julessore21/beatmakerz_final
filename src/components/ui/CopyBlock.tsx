"use client";

import { useState } from "react";

/** Un texte à copier tel quel (message type) : lisible en entier, un bouton le met dans le presse-papiers. */
export function CopyBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers refusé : le texte reste sélectionnable à la main.
    }
  };

  return (
    <div className="rounded-[20px] border border-line-strong bg-ink-850">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-1">
        <p className="eyebrow">{label}</p>
        <button type="button" onClick={() => void copy()} aria-live="polite" className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:text-accent">
          {copied ? "[ Copié ]" : "[ Copier ]"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap px-5 py-5 font-sans text-[15px] leading-[1.7] text-fg [overflow-wrap:anywhere]">{text}</pre>
    </div>
  );
}
