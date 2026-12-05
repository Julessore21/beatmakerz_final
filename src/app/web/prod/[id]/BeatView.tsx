"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, RotateCw } from "lucide-react";
import { useAudio } from "@/context/AudioPlayerContext";
import { cheapest, fetchBeat, type Beat, type BeatPrice } from "@/lib/catalog";
import { formatPrice, formatTime } from "@/lib/format";
import { useCatalog } from "@/lib/useCatalog";
import { cn } from "@/lib/cn";
import { Cover } from "@/components/shop/Cover";
import { EqBars, PlayToggle } from "@/components/shop/PlayToggle";
import { BuyBox } from "./BuyBox";

/** Halos violets sur le fond nuit de la marque. */
const HALOS =
  "radial-gradient(55% 40% at 12% 0%, rgba(79,43,212,0.38), transparent 70%), radial-gradient(45% 35% at 95% 30%, rgba(124,92,255,0.16), transparent 70%), radial-gradient(60% 40% at 50% 100%, rgba(91,53,232,0.14), transparent 70%)";
const pill = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[14px] font-bold uppercase tracking-[0.08em] transition-colors";
const primary = cn(pill, "bg-brand text-white hover:bg-brand-hover");
const outline = cn(pill, "border border-line-strong text-fg hover:bg-white/[0.06]");

/** Prix lisible d'une licence, ou null s'il manque (jamais « — », jamais « 0 € »). */
function priceOf(p: BeatPrice | null): string | null {
  if (!p || !(p.priceCents > 0)) return null;
  try {
    return formatPrice(p.priceCents, p.currency);
  } catch {
    return null;
  }
}
const pricedOffers = (beat: Beat) => beat.prices.filter((p) => priceOf(p) !== null);

export function BeatView({ id, initial }: { id: string; initial: Beat | null }) {
  const [beat, setBeat] = useState<Beat | null | undefined>(initial ?? undefined);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { beats } = useCatalog();

  // Le serveur n'a rien eu : même circuit que le catalogue, l'API (NEXT_PUBLIC_API_URL) lue depuis le navigateur.
  useEffect(() => {
    if (initial) return;
    let alive = true;
    const ctrl = new AbortController();
    // Une API qui dort ne laisse pas la page en chargement sans fin.
    const timer = setTimeout(() => ctrl.abort(), 15000);
    setFailed(false);
    fetchBeat(id, { signal: ctrl.signal })
      .then((b) => alive && setBeat(b))
      .catch(() => alive && setFailed(true))
      .finally(() => clearTimeout(timer));
    return () => {
      alive = false;
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [id, initial, attempt]);

  // Prods du même genre, tirées du catalogue déjà chargé pour tout le site.
  const similar = useMemo(() => {
    if (!beat || !beats) return [];
    const mine = new Set(beat.genres.map((g) => g.toLowerCase()));
    return beats.filter((b) => b.id !== beat.id && b.genres.some((g) => mine.has(g.toLowerCase()))).slice(0, 4);
  }, [beat, beats]);

  if (beat === undefined)
    return (
      <Shell>
        {failed ? (
          <State title="La prod ne répond pas" text="Le serveur se réveille parfois au premier passage de la journée. Réessaie dans quelques secondes.">
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className={primary}>
              <RotateCw className="h-4 w-4" />
              Réessayer
            </button>
            <Link href="/web/prodsurmesure" className={outline}>
              Prod sur mesure
            </Link>
          </State>
        ) : (
          <div role="status" className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-brand-lavender" aria-hidden="true" />
            <p className="text-[14px] text-fg-muted">Chargement de la prod…</p>
          </div>
        )}
      </Shell>
    );

  if (beat === null)
    return (
      <Shell>
        <State title="Prod introuvable" text="Elle a peut-être été achetée en exclusivité ou retirée du catalogue. Il y a plein d’autres prods à écouter.">
          <Link href="/web/catalogue" className={primary}>
            Voir le catalogue
          </Link>
        </State>
      </Shell>
    );

  const offers = pricedOffers(beat);
  const fromLabel = priceOf(cheapest({ prices: offers }));
  const facts = [
    ["Tempo", beat.bpm ? `${beat.bpm} BPM` : null],
    ["Tonalité", beat.key],
    ["Genre", beat.genres.slice(0, 2).join(", ") || null],
    ["Extrait", beat.previewSeconds ? formatTime(beat.previewSeconds) : null],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <Shell>
      <div className="pt-6 sm:pt-10">
        <Link href="/web/catalogue" className="inline-flex min-h-[44px] items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-fg-muted transition-colors hover:text-fg">
          <ArrowLeft className="h-4 w-4" />
          Catalogue
        </Link>

        {/* Téléphone : titre, écoute, achat. Grand écran : pochette à gauche, fiche et achat à droite. */}
        <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-x-14">
          <div className="order-1 lg:col-start-2 lg:row-start-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-lavender">Prod · {beat.artist}</p>
            <h1 className="mt-3 text-[40px] font-bold uppercase leading-[0.95] tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-[56px]">{beat.title}</h1>

            {facts.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {facts.map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-line bg-[#191926] px-4 py-3">
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-fg-faint">{k}</dt>
                    <dd className="mt-1 truncate font-mono text-[15px] tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {beat.moods.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                {beat.moods.map((m) => (
                  <li key={m} className="rounded-full border border-line px-3 py-1 text-[13px] text-fg-muted">
                    #{m}
                  </li>
                ))}
              </ul>
            )}

            {fromLabel && (
              <a href="#acheter" className={cn(primary, "mt-6 w-full lg:hidden")}>
                Acheter · {offers.length > 1 ? "dès " : ""}
                {fromLabel}
              </a>
            )}
          </div>

          <div className="order-2 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <Artwork beat={beat} queue={[beat, ...similar]} />
          </div>

          <div className="order-3 lg:col-start-2 lg:row-start-2">
            <BuyBox beat={beat} />
          </div>
        </div>

        <section aria-labelledby="similaires" className="mt-20 sm:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="similaires" className="text-[24px] font-bold uppercase tracking-[-0.01em] sm:text-[30px]">
              Dans le même style
            </h2>
            <Link href="/web/catalogue" className={outline}>
              Voir le catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {similar.length > 0 ? (
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {similar.map((b) => (
                <li key={b.id}>
                  <SimilarCard beat={b} />
                </li>
              ))}
            </ul>
          ) : beats ? (
            <p className="mt-4 text-[14px] text-fg-muted">Pas encore d’autre prod dans ce style. Le catalogue a plein d’autres sons à écouter.</p>
          ) : null}
        </section>
      </div>
    </Shell>
  );
}

/** Fond nuit à halos violets, glissé sous l'en-tête flottant. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate -mt-24 bg-brand-night pb-16 pt-24 sm:-mt-28 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: HALOS }} />
      <div className="container-site">{children}</div>
    </div>
  );
}

function State({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <div className="w-full max-w-lg rounded-[28px] border border-line bg-[#191926] px-6 py-10 sm:px-10">
        <h1 className="text-[28px] font-bold uppercase leading-tight tracking-[-0.01em] sm:text-[34px]">{title}</h1>
        <p className="mx-auto mt-3 max-w-sm text-[15px] text-fg-muted">{text}</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">{children}</div>
      </div>
    </div>
  );
}

/** La pochette et le lecteur du site (le même que la barre du bas). */
function Artwork({ beat, queue }: { beat: Beat; queue: Beat[] }) {
  const { track, isPlaying, currentTime, duration, seek, error } = useAudio();
  const current = track?.id === beat.id;
  const pct = current && duration > 0 ? (currentTime / duration) * 100 : 0;
  return (
    <div>
      <Cover id={beat.id} url={beat.coverUrl} title={beat.title} genres={beat.genres} bpm={beat.bpm} keyName={beat.key} className="w-full rounded-[28px] border border-line" />
      <div className="mt-4 flex items-center gap-3 rounded-full border border-line bg-[#191926] p-2 pr-5">
        <PlayToggle beat={beat} queue={queue} size="lg" />
        {current && isPlaying && <EqBars className="h-4" />}
        <span className="meta w-9 text-right">{formatTime(current ? currentTime : 0)}</span>
        <input
          type="range"
          className="range min-w-0 flex-1"
          min={0}
          max={current ? duration || 0 : 0}
          step={0.1}
          value={current ? currentTime : 0}
          disabled={!current}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ ["--fill" as string]: `${pct}%` }}
          aria-label="Position dans l’extrait"
        />
        <span className="meta w-9">{formatTime(current ? duration : (beat.previewSeconds ?? 0))}</span>
      </div>
      {!beat.previewUrl ? (
        <p className="mt-3 text-[13px] text-fg-muted">Pas encore d’extrait pour cette prod.</p>
      ) : current && error ? (
        <p className="mt-3 text-[13px] text-fg-muted" role="status">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SimilarCard({ beat }: { beat: Beat }) {
  const meta = [beat.genres[0], beat.bpm ? `${beat.bpm} BPM` : null, beat.key].filter(Boolean).join(" · ");
  const price = priceOf(cheapest({ prices: pricedOffers(beat) }));
  return (
    <Link href={`/web/prod/${beat.id}`} className="group block h-full rounded-[24px] border border-line bg-[#191926] p-2.5 transition-colors hover:border-line-strong sm:p-3">
      <Cover id={beat.id} url={beat.coverUrl} title={beat.title} genres={beat.genres} bpm={beat.bpm} keyName={beat.key} className="w-full rounded-[18px]" />
      <div className="px-1.5 pb-1.5 pt-3">
        <p className="truncate text-[14px] font-bold uppercase tracking-[0.02em] transition-colors group-hover:text-brand-lavender">{beat.title}</p>
        {meta && <p className="meta mt-1 truncate">{meta}</p>}
        {price && <p className="mt-2 font-mono text-[13px] tabular-nums">{price}</p>}
      </div>
    </Link>
  );
}
