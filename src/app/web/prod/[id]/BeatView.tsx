"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, Check, Link2 } from "lucide-react";
import { useAudio } from "@/context/AudioPlayerContext";
import { useCart } from "@/context/CartContext";
import { cheapest, fetchBeat, FORMAT_LABEL, type Beat, type BeatPrice } from "@/lib/catalog";
import { formatPrice, formatTime } from "@/lib/format";
import { useCatalog } from "@/lib/useCatalog";
import { useOffers } from "@/lib/useOffers";
import { cn } from "@/lib/cn";
import { FadeUp, RevealLines } from "@/components/fx/Reveal";
import { Scramble, Tag } from "@/components/fx/Scramble";
import { DashList } from "@/components/ui/DashList";
import { pill } from "@/components/ui/Pill";
import { SectionBar } from "@/components/ui/SectionBar";
import { StatusPage } from "@/components/ui/StatusPage";
import { AddToCart } from "@/components/shop/AddToCart";
import { BeatCover } from "@/components/shop/BeatCover";
import { FormatPicker } from "@/components/shop/FormatPicker";
import { EqBars, PlayToggle } from "@/components/shop/PlayToggle";
import { TrackList } from "@/components/shop/TrackList";

export function BeatView({ id, initial, initialBeats = null }: { id: string; initial: Beat | null; initialBeats?: Beat[] | null }) {
  const [beat, setBeat] = useState<Beat | null | undefined>(initial ?? undefined);
  const [failed, setFailed] = useState(false);
  // Le catalogue lu par le serveur : « Dans le même style » est dans le HTML (liens entre les fiches).
  const { beats } = useCatalog(initialBeats);

  // L'API dormait pendant le rendu serveur : on relit la prod depuis le navigateur.
  useEffect(() => {
    if (initial) return;
    fetchBeat(id)
      .then((b) => setBeat(b))
      .catch(() => setFailed(true));
  }, [id, initial]);

  const similar = useMemo(() => {
    if (!beat || !beats) return [];
    const others = beats.filter((b) => b.id !== beat.id);
    const same = others.filter((b) => b.genres.some((g) => beat.genres.includes(g)));
    return (same.length >= 3 ? same : others).slice(0, 6);
  }, [beat, beats]);

  if (beat === undefined)
    return failed ? (
      <StatusPage tag="Connexion" lines={["La prod ne", "se charge pas."]} text="Le serveur se réveille parfois en quelques secondes au premier passage de la journée.">
        <button type="button" className={pill("solid")} onClick={() => location.reload()}>
          [ Réessayer ]
        </button>
        <Link href="/web/catalogue" className={pill("line")}>
          [ Le catalogue ]
        </Link>
      </StatusPage>
    ) : (
      <div className="container-site pt-8 sm:pt-14" aria-busy="true" aria-label="Chargement de la prod">
        <div className="skeleton h-4 w-32" />
        <div className="skeleton mt-10 h-[clamp(56px,10vw,152px)] w-3/4 rounded-[20px]" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="skeleton aspect-[4/5] w-full rounded-[28px]" />
          <div className="hidden space-y-3 lg:block">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton h-4 w-2/3" />
            ))}
          </div>
        </div>
      </div>
    );

  if (beat === null)
    return (
      <StatusPage tag="Prod introuvable" lines={["Plus", "en vente."]} text={<p>Cette prod n’est plus en vente. <span className="text-fg-faint">Elle a peut-être été achetée en exclusivité. Le catalogue en a plein d’autres.</span></p>}>
        <Link href="/web/catalogue" className={pill("solid")}>
          [ Voir le catalogue ]
        </Link>
      </StatusPage>
    );

  const queue = similar.length ? [beat, ...similar] : [beat];
  const rows: [string, string][] = [
    ["Prod", beat.title],
    ["Tempo", beat.bpm ? `${beat.bpm} BPM` : "—"],
    ["Tonalité", beat.key ?? "—"],
    ["Genre", beat.genres.slice(0, 2).join(", ") || "—"],
    ["Extrait", beat.previewSeconds ? formatTime(beat.previewSeconds) : "—"],
    ["Fichiers", beat.formats.filter((f) => f !== "stems").map((f) => FORMAT_LABEL[f] ?? f).join(" + ") || "—"],
  ];

  return (
    <>
      <div className="container-site pt-6 sm:pt-12">
        <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
          <Link href="/web/catalogue" className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-fg">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />[ Catalogue ]
          </Link>
          <span className="eyebrow truncate">{[beat.genres[0], beat.bpm ? `${beat.bpm} BPM` : null, beat.key].filter(Boolean).join(" · ")}</span>
        </div>

        <RevealLines lines={[beat.title]} className="mt-8 text-[clamp(56px,10.5vw,152px)] font-medium leading-[0.88] tracking-[-0.055em] [overflow-wrap:anywhere] sm:mt-12" />
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Prod. {beat.artist}</p>

        <div className="mt-10 grid gap-12 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <Artwork beat={beat} queue={queue} />
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <dl className="space-y-2.5 font-mono text-[12px] uppercase tracking-[0.12em]">
              {rows.map(([k, v], i) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3">
                  <dt className="text-fg-faint">{k} :</dt>
                  <dd className="min-w-0 text-fg [overflow-wrap:anywhere]">
                    <Scramble text={v.toUpperCase()} delay={i * 90} />
                  </dd>
                </div>
              ))}
            </dl>
            {beat.moods.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Ambiances">
                {beat.moods.map((m) => (
                  <li key={m} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                    {m}
                  </li>
                ))}
              </ul>
            )}
            <LicenseBox beat={beat} />
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="container-site pt-28 sm:pt-40">
          <SectionBar className="mb-10" tag="Écouter aussi" link={{ href: beat.genres[0] ? `/web/catalogue?genre=${encodeURIComponent(beat.genres[0])}` : "/web/catalogue", label: "Tout le style" }} />
          <RevealLines as="h2" lines={["Dans le", "même style."]} className="mb-10 text-[clamp(36px,4.4vw,56px)] font-medium leading-[0.98] tracking-[-0.04em]" />
          <TrackList beats={similar} numbered={false} />
        </section>
      )}
    </>
  );
}

/** La pochette en grand (elle se pose en montant à l'écran), et l'écoute juste dessous. */
function Artwork({ beat, queue }: { beat: Beat; queue: Beat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const { track, isPlaying, currentTime, duration, seek } = useAudio();
  const current = track?.id === beat.id;
  const playing = current && isPlaying;
  const pct = current && duration > 0 ? (currentTime / duration) * 100 : 0;
  return (
    <div ref={ref} className="min-w-0">
      <motion.div style={reduce ? undefined : { scale }}>
        <BeatCover id={beat.id} title={beat.title} genres={beat.genres} bpm={beat.bpm} keyName={beat.key} url={beat.coverUrl} playing={playing} className="aspect-[4/5] w-full rounded-[28px] border border-white/10" />
      </motion.div>
      <div className="mt-5 flex items-center gap-4 rounded-full border border-line bg-ink-850 py-2 pl-2 pr-5">
        <PlayToggle beat={beat} queue={queue} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
            <span className="flex items-center gap-2">
              {playing && <EqBars className="h-3" />}
              {!beat.previewUrl ? "Pas d’extrait" : playing ? "En écoute" : "Extrait"}
            </span>
            <span className="tabular-nums">
              {formatTime(current ? currentTime : 0)} / {formatTime(current ? duration : beat.previewSeconds ?? 0)}
            </span>
          </div>
          <input
            type="range"
            className="range mt-2.5 w-full"
            min={0}
            max={current ? duration || 0 : 0}
            step={0.1}
            value={current ? currentTime : 0}
            disabled={!current}
            onChange={(e) => seek(Number(e.target.value))}
            style={{ ["--fill" as string]: `${pct}%` }}
            aria-label="Position dans l’extrait"
          />
        </div>
      </div>
    </div>
  );
}

function LicenseBox({ beat }: { beat: Beat }) {
  const { licenses } = useOffers();
  const { lines } = useCart();
  const inCart = lines.find((l) => l.beatId === beat.id);
  const [chosen, setChosen] = useState<BeatPrice | null>(() => (inCart && beat.prices.find((p) => p.licenseTypeId === inCart.licenseTypeId)) || cheapest(beat));
  const [copied, setCopied] = useState(false);
  const license = licenses?.find((l) => l.id === chosen?.licenseTypeId);
  const files = license ? license.files.filter((f) => beat.formats.includes(f)) : beat.formats.filter((f) => f !== "stems");
  const choice = files.includes("mp3") && files.includes("wav");

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: beat.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* partage annulé */
    }
  };

  return (
    <FadeUp className="mt-10 rounded-[28px] border border-line-strong bg-ink-800 p-6 sm:p-8">
      {beat.prices.length > 1 && (
        <div className="mb-8 grid gap-2" role="radiogroup" aria-label="Licence">
          {beat.prices.map((p) => {
            const on = chosen?.licenseTypeId === p.licenseTypeId;
            return (
              <button
                key={p.licenseTypeId}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setChosen(p)}
                className={cn("flex min-h-[48px] items-center justify-between rounded-full border px-5 text-left font-mono text-[11px] uppercase tracking-[0.14em] transition-colors", on ? "border-accent bg-accent-soft text-fg" : "border-line text-fg-muted hover:border-line-strong hover:text-fg")}
              >
                <span>Licence {p.code}</span>
                <span className="tabular-nums">{formatPrice(p.priceCents, p.currency)}</span>
              </button>
            );
          })}
        </div>
      )}

      {chosen ? (
        <>
          <Tag className="eyebrow" scramble={false}>
            {`Licence ${chosen.code}`}
          </Tag>
          <p className="mt-6 text-[52px] font-medium leading-none tracking-[-0.045em] tabular-nums sm:text-[64px]">{formatPrice(chosen.priceCents, chosen.currency)}</p>
          <p className="mt-3 text-[15px] text-fg-muted">Pour poser sur cette prod et la sortir.</p>
          {choice && <FormatPicker className="mt-7" />}
          <DashList
            className="mt-7 border-t border-line pt-6"
            items={[
              ...(files.length > 0 && !choice ? [`Fichiers : ${files.map((f) => FORMAT_LABEL[f] ?? f).join(" + ")}`] : []),
              "Usage commercial : streaming, clips, scène",
              "Non exclusive, revente de la prod interdite",
              "Téléchargement dans ton compte dès le paiement",
            ]}
          />
          <div className="mt-8 flex gap-2">
            <AddToCart beat={beat} price={chosen} size="lg" look="pill" className="min-w-0 flex-1" />
            <button
              type="button"
              onClick={() => void share()}
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:bg-white/[0.06]"
              aria-label={copied ? "Lien copié" : "Partager la prod"}
              title={copied ? "Lien copié" : "Partager"}
            >
              {copied ? <Check className="h-5 w-5 text-accent" /> : <Link2 className="h-5 w-5" />}
            </button>
          </div>
          <p aria-live="polite" className="sr-only">
            {copied ? "Lien copié" : ""}
          </p>
        </>
      ) : (
        <div>
          <Tag className="eyebrow" scramble={false}>
            Bientôt
          </Tag>
          <p className="mt-6 text-[28px] font-medium tracking-[-0.03em]">Pas encore en vente</p>
          <p className="mt-2 text-[15px] text-fg-muted">Les fichiers de cette prod arrivent. En attendant, tu peux demander une prod sur mesure.</p>
          <Link href="/web/prodsurmesure" className={pill("line", "mt-6")}>
            [ Prod sur mesure ]
          </Link>
        </div>
      )}
      <p className="mt-7 border-t border-line pt-5 text-[14px] text-fg-muted">
        Tu veux cette prod en exclusivité ?{" "}
        <Link href="/web/contact" className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent">
          Écris-nous
        </Link>
        .
      </p>
    </FadeUp>
  );
}
