"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LEGAL } from "@/lib/site";
import { cn } from "@/lib/cn";

export type TocItem = { id: string; n: string; label: string };

/**
 * Le sommaire collant des textes légaux : la section en cours de lecture s'allume,
 * puis les autres textes. Au téléphone, il se replie en tête de page.
 */
export function LegalToc({
  items,
  current,
  links = LEGAL,
  linksLabel = "Autres textes",
}: {
  items: TocItem[];
  current: string;
  /** Les liens sous le sommaire : les textes légaux, ou ceux d'un guide. */
  links?: readonly { href: string; label: string }[];
  linksLabel?: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((el): el is HTMLElement => !!el);
    // Une section est « en cours » quand elle passe la bande haute de l'écran.
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const list = (
    <ol className="space-y-0.5">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            aria-current={active === it.id ? "location" : undefined}
            className={cn("group grid min-h-[36px] grid-cols-[2.25rem_1fr] items-baseline gap-2 py-1.5 text-[14px] leading-snug transition-colors", active === it.id ? "text-fg" : "text-fg-muted hover:text-fg")}
          >
            <span className={cn("font-mono text-[11px] tracking-[0.1em] transition-colors", active === it.id ? "text-accent" : "text-fg-faint")}>{it.n}</span>
            <span>{it.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  const others = (
    <ul className="space-y-1">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={l.href === current ? "page" : undefined}
            className={cn("inline-flex min-h-[36px] items-center font-mono text-[11px] uppercase tracking-[0.14em] transition-colors", l.href === current ? "text-fg" : "text-fg-muted hover:text-fg")}
          >
            [ {l.label} ]
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Téléphone et tablette : replié en tête. */}
      <details className="group rounded-[20px] border border-line bg-ink-850 lg:hidden">
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted [&::-webkit-details-marker]:hidden">
          [ Sommaire · {String(items.length).padStart(2, "0")} ]
          <span aria-hidden="true" className="text-[16px] leading-none transition-transform duration-300 group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="border-t border-line px-5 pb-5 pt-3">{list}</div>
      </details>

      {/* Ordinateur : collé à gauche pendant la lecture. */}
      <nav aria-label="Sommaire" className="hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto lg:pr-2">
        <p className="eyebrow">[ Sommaire ]</p>
        <div className="mt-4">{list}</div>
        <p className="eyebrow mt-10">[ {linksLabel} ]</p>
        <div className="mt-3">{others}</div>
      </nav>
    </>
  );
}
