"use client";

import Link from "next/link";
import { useAudio } from "@/context/AudioPlayerContext";
import { cheapest, type Beat } from "@/lib/catalog";
import { FadeUp } from "@/components/fx/Reveal";
import { AddToCart } from "./AddToCart";
import { BeatCover } from "./BeatCover";
import { PlayToggle } from "./PlayToggle";

/** Une prod en carte : sa grande pochette (qu'on écoute sur place), son titre, son prix. Panier vide, catalogue en pochettes. */
export function BeatCard({ beat, queue, delay = 0 }: { beat: Beat; queue: Beat[]; delay?: number }) {
  const { track, isPlaying } = useAudio();
  const playing = track?.id === beat.id && isPlaying;
  const price = cheapest(beat);
  return (
    <FadeUp delay={delay} y={16}>
      <Link href={`/web/prod/${beat.id}`} aria-label={`Fiche de ${beat.title}`} className="group block rounded-[20px]">
        <BeatCover
          id={beat.id}
          title={beat.title}
          genres={beat.genres}
          bpm={beat.bpm}
          keyName={beat.key}
          url={beat.coverUrl}
          playing={playing}
          className="aspect-[4/5] w-full rounded-[20px] border border-white/10 transition-transform duration-500 group-hover:scale-[0.985]"
        />
      </Link>
      {/* L'écoute sous la pochette, jamais sur son titre. */}
      <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto sm:flex-1">
          <PlayToggle beat={beat} queue={queue} size="cover" tone="solid" />
          <div className="min-w-0">
            <p className="truncate text-[17px] font-medium tracking-[-0.01em]">{beat.title}</p>
            <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">{[beat.genres[0], beat.bpm ? `${beat.bpm} BPM` : null].filter(Boolean).join(" · ")}</p>
          </div>
        </div>
        {price && <AddToCart beat={beat} />}
      </div>
    </FadeUp>
  );
}
