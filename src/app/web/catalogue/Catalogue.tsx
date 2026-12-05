"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { Search, X } from "lucide-react";
import { BPM_RANGES, filterBeats, genresOf, type Beat, type BpmRange, type Sort } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useCatalog } from "@/lib/useCatalog";
import { useOffers } from "@/lib/useOffers";
import { cn } from "@/lib/cn";
import { CountUp } from "@/components/fx/CountUp";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";
import { BeatCard } from "@/components/shop/BeatCard";
import { TrackList, TrackListSkeleton } from "@/components/shop/TrackList";

const SORTS: { id: Sort; label: string }[] = [
  { id: "recent", label: "Les plus récentes" },
  { id: "bpm-asc", label: "Tempo croissant" },
  { id: "bpm-desc", label: "Tempo décroissant" },
  { id: "price-asc", label: "Prix croissant" },
];
const two = (n: number) => String(n).padStart(2, "0");

export function Catalogue({ initialBeats = null }: { initialBeats?: Beat[] | null }) {
  const { beats, error, retry } = useCatalog(initialBeats);
  const { basic } = useOffers();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = params.get("q") ?? "";
  const genre = params.get("genre");
  const bpm = (params.get("bpm") as BpmRange | null) ?? "all";
  const sort = (params.get("tri") as Sort | null) ?? "recent";
  // La vue se garde dans l'adresse, comme les filtres : la liste par défaut, ou les pochettes en grand.
  const covers = params.get("vue") === "pochettes";

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value && value !== "all" && value !== "recent") next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const reset = () => router.replace(covers ? `${pathname}?vue=pochettes` : pathname, { scroll: false });

  const genres = useMemo(() => (beats ? genresOf(beats) : []), [beats]);
  const shown = useMemo(() => (beats ? filterBeats(beats, { query, genre, bpm, sort }) : []), [beats, query, genre, bpm, sort]);
  const filtered = Boolean(query || genre || bpm !== "all");
  const basicPrice = basic ? formatPrice(basic.priceCents, basic.currency) : null;

  return (
    <>
      <PageHero
        tag="Catalogue"
        lines={["Toutes", "les prods."]}
        text={
          <p>
            Écoute les extraits, <span className="text-fg-faint">filtre par genre ou par tempo, ajoute au panier sans quitter la page.</span>
          </p>
        }
        aside={
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
            <Fact k="Prods" v={beats ? <CountUp to={beats.length} format={(n) => two(n)} /> : "—"} />
            <Fact k="Genres" v={beats ? <CountUp to={genres.length} format={(n) => two(n)} /> : "—"} />
            <Fact k="La prod" v={basicPrice ?? "—"} />
          </dl>
        }
      />

      {/* Recherche et filtres, toujours à portée */}
      <div className="sticky top-[76px] z-30 mt-16 border-b border-line bg-ink/85 py-4 backdrop-blur-xl sm:top-[84px] sm:mt-24">
        <div className="container-site">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            <label className="relative flex-1">
              <span className="sr-only">Rechercher une prod</span>
              <Search className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-faint" aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => set("q", e.target.value || null)}
                placeholder="Titre, genre, ambiance, 140 bpm…"
                className="field-line mt-0 pb-2 pl-8 pt-2"
                type="search"
                enterKeyHint="search"
              />
            </label>
            <div className="grid grid-cols-2 gap-2 lg:flex">
              <select value={bpm} onChange={(e) => set("bpm", e.target.value)} className="select-pill lg:w-auto" aria-label="Tempo">
                {BPM_RANGES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id === "all" ? "Tous les tempos" : `${r.label} BPM`}
                  </option>
                ))}
              </select>
              <select value={sort} onChange={(e) => set("tri", e.target.value)} className="select-pill lg:w-auto" aria-label="Trier">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {genres.length > 0 && (
            <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]" role="group" aria-label="Genres">
              <Chip active={!genre} onClick={() => set("genre", null)}>
                Tous
              </Chip>
              {genres.map((g) => {
                const on = genre?.toLowerCase() === g.toLowerCase();
                return (
                  <Chip key={g} active={on} onClick={() => set("genre", on ? null : g)}>
                    {g}
                  </Chip>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="container-site pt-8">
        {error ? (
          <div className="py-16 sm:py-24">
            <p className="text-[clamp(32px,4vw,52px)] font-medium leading-[1] tracking-[-0.04em]">{error}</p>
            <p className="mt-4 max-w-md text-[17px] text-fg-muted">Il se réveille en quelques secondes au premier passage de la journée.</p>
            <button type="button" onClick={retry} className={pill("solid", "mt-8")}>
              [ Réessayer ]
            </button>
          </div>
        ) : !beats ? (
          <TrackListSkeleton rows={10} />
        ) : shown.length ? (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-fg-muted" aria-live="polite">
                  [ {filtered ? `${two(shown.length)} résultat${shown.length > 1 ? "s" : ""}` : `${two(shown.length)} prods`} ]
                </span>
                {filtered && (
                  <button type="button" onClick={reset} className="inline-flex min-h-[44px] items-center gap-1.5 text-fg-muted transition-colors hover:text-fg sm:min-h-0">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Effacer les filtres
                  </button>
                )}
              </div>
              <div className="flex rounded-full border border-line p-1" role="group" aria-label="Affichage">
                {[
                  { id: null, label: "Liste" },
                  { id: "pochettes", label: "Pochettes" },
                ].map((v) => {
                  const on = covers === (v.id === "pochettes");
                  return (
                    <button
                      key={v.label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => set("vue", v.id)}
                      className={cn("h-9 rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors", on ? "bg-fg text-ink" : "text-fg-muted hover:text-fg")}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>
            {covers ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
                {shown.map((b, i) => (
                  <BeatCard key={b.id} beat={b} queue={shown} delay={(i % 4) * 0.06} />
                ))}
              </div>
            ) : (
              <TrackList beats={shown} />
            )}
          </>
        ) : (
          <div className="py-16 sm:py-24">
            <p className="text-[clamp(32px,4vw,52px)] font-medium leading-[1] tracking-[-0.04em]">{beats.length ? "Aucune prod ne correspond." : "Les premières prods arrivent très bientôt."}</p>
            {beats.length > 0 && (
              <button type="button" onClick={reset} className={pill("line", "mt-8")}>
                [ Effacer les filtres ]
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

function Fact({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-faint">{k}</dt>
      <dd className="mt-1.5 text-[17px] font-medium tracking-[-0.01em] tabular-nums">{v}</dd>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-9 shrink-0 rounded-full border px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
        active ? "border-fg bg-fg text-ink" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
