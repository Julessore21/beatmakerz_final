"use client";

import { Loader2, Pause, Play } from "lucide-react";
import { useAudio } from "@/context/AudioPlayerContext";
import type { Beat } from "@/lib/catalog";
import { cn } from "@/lib/cn";

/** Trois barres qui bougent : la prod qui joue. */
export function EqBars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex h-3.5 items-end gap-[2px]", className)} aria-hidden="true">
      {[0, 0.2, 0.4].map((d) => (
        <span key={d} className="h-full w-[3px] origin-bottom animate-bars rounded-full bg-accent" style={{ animationDelay: `${d}s` }} />
      ))}
    </span>
  );
}

const SIZE = { md: "h-9 w-9", cover: "h-11 w-11", lg: "h-14 w-14" } as const;
const TONE = {
  soft: "bg-white/[0.08] text-fg hover:bg-white/[0.16]",
  glass: "bg-ink/70 text-white backdrop-blur-md hover:bg-ink/90",
  solid: "bg-fg text-ink hover:bg-white/85",
} as const;

/**
 * Lecture / pause d'une prod, à l'endroit où on la voit.
 * size « cover » : posé sur une pochette (verre sombre par défaut) ; « lg » : le grand bouton blanc d'une fiche.
 */
export function PlayToggle({
  beat,
  queue,
  size = "md",
  tone,
  className,
}: {
  beat: Beat;
  queue?: Beat[];
  size?: keyof typeof SIZE;
  tone?: keyof typeof TONE;
  className?: string;
}) {
  const { track, isPlaying, isLoading, toggle } = useAudio();
  const current = track?.id === beat.id;
  const playing = current && isPlaying;
  const disabled = !beat.previewUrl;
  const icon = size === "lg" ? "h-6 w-6" : "h-4 w-4";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        toggle(beat, queue);
      }}
      aria-label={disabled ? "Pas d’extrait" : playing ? `Mettre en pause ${beat.title}` : `Écouter ${beat.title}`}
      className={cn(
        "grid shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-150 active:scale-95 disabled:opacity-40",
        SIZE[size],
        TONE[tone ?? (size === "lg" ? "solid" : size === "cover" ? "glass" : "soft")],
        className,
      )}
    >
      {current && isLoading ? (
        <Loader2 className={cn("animate-spin", icon)} />
      ) : playing ? (
        <Pause className={icon} fill="currentColor" strokeWidth={0} />
      ) : (
        <Play className={cn(icon, "translate-x-[1px]")} fill="currentColor" strokeWidth={0} />
      )}
    </button>
  );
}
