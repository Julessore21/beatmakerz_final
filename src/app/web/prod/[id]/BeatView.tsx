"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Link2, Loader2 } from "lucide-react";
import { useAudio } from "@/context/AudioPlayerContext";
import { useCart } from "@/context/CartContext";
import { cheapest, fetchBeat, FORMAT_LABEL, type Beat, type BeatPrice } from "@/lib/catalog";
import { formatPrice, formatTime } from "@/lib/format";
import { useCatalog } from "@/lib/useCatalog";
import { useOffers } from "@/lib/useOffers";
import { cn } from "@/lib/cn";
import { AddToCart } from "@/components/shop/AddToCart";
import { Cover } from "@/components/shop/Cover";
import { EqBars, PlayToggle } from "@/components/shop/PlayToggle";

/** Identité Beatmakerz : cartes #191926 très arrondies à bordure fine, pilules violettes, libellés en petites majuscules espacées. */
const CARD = "rounded-[24px] border border-white/10 bg-[#191926]";
const LABEL = "font-mono text-[12px] uppercase tracking-[0.16em] text-fg-faint";
const PILL = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors";
const PILL_MAIN = cn(PILL, "bg-brand text-white hover:bg-brand-hover");
const PILL_GHOST = cn(PILL, "border border-white/15 text-fg hover:bg-white/[0.06]");

/** Au-delà, on arrête d'attendre l'API et on le dit : pas de chargement sans fin. */
const TIMEOUT_MS = 10_000;

/** Les licences qu'on peut vraiment acheter : un prix renvoyé par l'API, jamais un prix inventé ni « — ». */
const sellable = (beat: Beat) => beat.prices.filter((p) => p.priceCents > 0);

export function BeatView({ id, initial }: { id: string; initial: Beat | null }) {
  const [beat, setBeat] = useState<Beat | null | undefined>(initial ?? undefined);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { beats } = useCatalog();

  // Même circuit que le catalogue : l'API (NEXT_PUBLIC_API_URL), relue depuis le navigateur
  // quand le rendu serveur n'a rien obtenu (API endormie, 404, ou variable de build absente).
  useEffect(() => {
    if (initial && attempt === 0) return;
    let alive = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    fetchBeat(id, { signal: ctrl.signal })
      .then((b) => {
        if (alive) setBeat(b);
      })
      .catch(() => {
        if (alive) setFailed(true);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      alive = false;
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [id, initial, attempt]);

  const retry = () => {
    setFailed(false);
    setAttempt((a) => a + 1);
  };

  // Prods similaires : même genre seulement.
  const similar = useMemo(() => {
    if (!beat || !beats) return [];
    const genres = beat.genres.map((g) => g.toLowerCase());
    return beats.filter((b) => b.id !== beat.id && b.genres.some((g) => genres.includes(g.toLowerCase()))).slice(0, 4);
  }, [beat, beats]);

  if (beat === undefined)
    return (
      <Shell>
        {failed ? (
          <State title="La prod ne se charge pas" text="Le serveur ne répond pas pour le moment. Il se réveille en quelques secondes au premier passage de la journée : réessaie, ou fais-toi composer ta prod sur mesure.">
            <button type="button" onClick={retry} className={PILL_MAIN}>
              Réessayer
            </button>
            <Link href="/web/prodsurmesure" className={PILL_GHOST}>
              Prod sur mesure
            </Link>
          </State>
        ) : (
          <div className="grid min-h-[50vh] place-items-center" role="status" aria-live="polite">
            <p className="inline-flex items-center gap-3 text-[14px] text-fg-muted">
              <Loader2 className="h-5 w-5 animate-spin text-brand-lavender" aria-hidden="true" />
              Chargement de la prod…
            </p>
          </div>
        )}
      </Shell>
    );

  if (beat === null)
    return (
      <Shell>
        <State title="Prod introuvable" text="Cette prod n’est plus en vente : elle a peut-être été achetée en exclusivité. Le catalogue en a plein d’autres.">
          <Link href="/web/catalogue" className={PILL_MAIN}>
            Voir le catalogue
          </Link>
        </State>
      </Shell>
    );

  const stats = [
    { label: "Tempo", value: beat.bpm ? `${beat.bpm} BPM` : null },
    { label: "Tonalité", value: beat.key },
    { label: "Genre", value: beat.genres.join(", ") || null },
    { label: "Extrait", value: beat.previewSeconds ? formatTime(beat.previewSeconds) : null },
  ].filter((s): s is { label: string; value: string } => Boolean(s.value));
  const hasDetails = stats.length > 0 || beat.moods.length > 0;

  return (
    <Shell>
      <Link href="/web/catalogue" className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2 text-[14px] text-fg-muted hover:text-fg">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Catalogue
      </Link>

      {/* Téléphone : titre, écoute, achat, puis les détails. Grand écran : la pochette à gauche, le reste à droite. */}
      <div className="mt-4 grid gap-6 sm:mt-6 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-14">
        <div className="lg:col-start-2 lg:row-start-1">
          <p className={LABEL}>Prod · {beat.artist}</p>
          <h1 className="mt-3 text-[36px] font-bold uppercase leading-[0.95] tracking-[-0.03em] [overflow-wrap:anywhere] sm:text-[52px]">{beat.title}</h1>
        </div>

        <div className="lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-start">
          <Player beat={beat} queue={similar.length ? [beat, ...similar] : [beat]} />
        </div>

        <div className={cn("lg:col-start-2 lg:self-start", hasDetails ? "lg:row-start-3" : "lg:row-start-2")}>
          <BuyBox beat={beat} />
        </div>

        {hasDetails && (
          <div className="lg:col-start-2 lg:row-start-2">
            {stats.length > 0 && (
              <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="min-w-0 rounded-2xl border border-white/10 bg-[#191926] px-4 py-3">
                    <dt className={LABEL}>{s.label}</dt>
                    <dd className="mt-1 truncate font-mono text-[15px] tabular-nums" title={s.value}>
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {beat.moods.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                {beat.moods.map((m) => (
                  <li key={m} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-fg-muted">
                    #{m}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <Similar beats={similar} />
    </Shell>
  );
}

/** Le fond de la fiche : nuit #090912 et halos violets, jusque sous l'en-tête. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate -mt-24 bg-brand-night pt-24 sm:-mt-28 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(55%_45%_at_15%_10%,rgba(79,43,212,0.32),transparent_70%),radial-gradient(45%_40%_at_90%_35%,rgba(124,92,255,0.18),transparent_70%)]"
      />
      <div className="container-site pb-16 pt-6 sm:pt-10">{children}</div>
    </div>
  );
}

function State({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className={cn(CARD, "mx-auto mt-6 flex max-w-xl flex-col items-center gap-4 px-6 py-12 text-center")}>
      <h1 className="text-[28px] font-bold uppercase leading-tight tracking-[-0.02em]">{title}</h1>
      <p className="text-[15px] text-fg-muted">{text}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}

/** Le lecteur de la fiche : la pochette, et l'extrait joué par le lecteur du site (barre du bas). */
function Player({ beat, queue }: { beat: Beat; queue: Beat[] }) {
  const { track, isPlaying, currentTime, duration, seek } = useAudio();
  const current = track?.id === beat.id;
  const pct = current && duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  return (
    <div className={cn(CARD, "mx-auto w-full max-w-[380px] p-3 sm:p-4 lg:max-w-none")}>
      <Cover id={beat.id} url={beat.coverUrl} title={beat.title} genres={beat.genres} bpm={beat.bpm} keyName={beat.key} className="w-full rounded-[18px] border border-white/10" />
      <div className="mt-4 flex items-center gap-3 px-1 pb-1">
        <PlayToggle beat={beat} queue={queue} size="lg" />
        <div className="min-w-0 flex-1">
          <p className={cn(LABEL, "flex items-center gap-2")}>
            {current && isPlaying && <EqBars />}
            {!beat.previewUrl ? "Pas d’extrait pour le moment" : current && isPlaying ? "En écoute" : "Écoute l’extrait"}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <span className="meta w-9 shrink-0 text-right">{formatTime(current ? currentTime : 0)}</span>
            <input
              type="range"
              className="range min-w-0 flex-1"
              min={0}
              max={current ? duration || 0 : 0}
              step={0.1}
              value={current ? currentTime : 0}
              disabled={!current}
              onChange={(e) => seek(Number(e.target.value))}
              style={{ background: `linear-gradient(to right, #7C5CFF, #9F8CFF ${pct}%, rgba(255,255,255,0.16) ${pct}%)` }}
              aria-label="Position dans l’extrait"
            />
            <span className="meta w-9 shrink-0">{formatTime(current ? duration : beat.previewSeconds ?? 0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BuyBox({ beat }: { beat: Beat }) {
  const { licenses } = useOffers();
  const { lines } = useCart();
  const prices = useMemo(() => sellable(beat), [beat]);
  const inCart = lines.find((l) => l.beatId === beat.id);
  const [chosen, setChosen] = useState<BeatPrice | null>(() => (inCart && prices.find((p) => p.licenseTypeId === inCart.licenseTypeId)) || cheapest({ prices }));
  const [copied, setCopied] = useState(false);
  const license = licenses?.find((l) => l.id === chosen?.licenseTypeId);
  const files = license ? license.files.filter((f) => beat.formats.includes(f)) : beat.formats.filter((f) => f !== "stems");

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
    <section aria-labelledby="acheter" className={cn(CARD, "p-5 sm:p-7")}>
      <h2 id="acheter" className="text-[13px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
        {chosen ? "Choisis ta licence" : "Pas encore en vente"}
      </h2>

      {chosen ? (
        <>
          <div className="mt-4 grid gap-2" role="radiogroup" aria-label="Licence">
            {prices.map((p) => {
              const on = chosen.licenseTypeId === p.licenseTypeId;
              return (
                <button
                  key={p.licenseTypeId}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setChosen(p)}
                  className={cn(
                    "flex min-h-[56px] items-center justify-between gap-4 rounded-2xl border px-4 text-left transition-colors",
                    on ? "border-brand-vivid bg-brand/20" : "border-white/10 hover:border-white/20",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full border", on ? "border-brand-vivid bg-brand-vivid" : "border-white/25")}>
                      {on && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    <span className="font-semibold uppercase tracking-[0.04em]">Licence {p.code}</span>
                  </span>
                  <span className="font-mono text-[16px] tabular-nums">{formatPrice(p.priceCents, p.currency)}</span>
                </button>
              );
            })}
          </div>

          <ul className="mt-5 space-y-2.5 text-[14px] text-fg-muted">
            {files.length > 0 && <Point>Fichiers : {files.map((f) => FORMAT_LABEL[f] ?? f).join(" + ")}</Point>}
            <Point>Usage commercial : streaming, clips, scène</Point>
            <Point>Non exclusive, revente de la prod interdite</Point>
            <Point>Téléchargement dans ton compte dès le paiement</Point>
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <AddToCart beat={beat} price={chosen} size="lg" className="w-full" />
            <div className="flex gap-3">
              {inCart && (
                <Link href="/web/panier" className={cn(PILL_GHOST, "flex-1")}>
                  Voir mon panier
                </Link>
              )}
              <button type="button" onClick={() => void share()} className={cn(PILL_GHOST, "flex-1")}>
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Lien copié" : "Partager"}
              </button>
            </div>
          </div>
        </>
      ) : (
        <p className="mt-3 text-[14px] text-fg-muted">Les fichiers de cette prod arrivent. En attendant, fais-toi composer ta prod sur mesure.</p>
      )}

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em]">Pas trouvé ton son ?</p>
        <p className="mt-1 text-[14px] text-fg-muted">Une prod faite pour toi, à partir de tes références, et vendue qu’à toi.</p>
        <Link href="/web/prodsurmesure" className={cn(PILL_GHOST, "mt-4")}>
          Prod sur mesure
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-4 text-[13px] text-fg-faint">
          Tu veux cette prod en exclusivité ?{" "}
          <Link href="/web/contact" className="text-fg-muted underline underline-offset-4 hover:text-fg">
            Écris-nous
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/** Bas de fiche : les prods du même genre en cartes, et le chemin vers tout le catalogue. */
function Similar({ beats }: { beats: Beat[] }) {
  return (
    <section aria-labelledby="similaires" className="mt-16 sm:mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="similaires" className="text-[24px] font-bold uppercase tracking-[-0.01em] sm:text-[32px]">
          {beats.length ? "Dans le même style" : "Écoute la suite"}
        </h2>
        <Link href="/web/catalogue" className={PILL_MAIN}>
          Voir le catalogue
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      {beats.length > 0 && (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {beats.map((b) => {
            const from = cheapest({ prices: sellable(b) });
            const price = from ? formatPrice(from.priceCents, from.currency) : null;
            const meta = [b.bpm ? `${b.bpm} BPM` : null, b.key].filter(Boolean).join(" · ");
            return (
              <li key={b.id}>
                <Link href={`/web/prod/${b.id}`} className={cn(CARD, "block h-full p-2.5 transition-colors hover:border-white/25")}>
                  <Cover id={b.id} url={b.coverUrl} title={b.title} genres={b.genres} className="w-full rounded-[18px]" />
                  <div className="px-1.5 pb-1.5 pt-3">
                    <p className="truncate text-[15px] font-bold uppercase">{b.title}</p>
                    {meta && <p className="meta mt-1 truncate">{meta}</p>}
                    {price && <p className="mt-2 text-[14px] font-semibold tabular-nums text-brand-lavender">{price}</p>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-lavender" strokeWidth={2.5} aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}
