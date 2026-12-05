"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { BPM_RANGES, filterBeats, genresOf, type BpmRange, type Sort } from "@/lib/catalog";
import { useCatalog } from "@/lib/useCatalog";
import { cn } from "@/lib/cn";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PageTitle } from "@/components/ui/PageTitle";
import { TrackList, TrackListSkeleton } from "@/components/shop/TrackList";

/**
 * Catalogue : toutes les prods publiées (chargées une fois par useCatalog, directement depuis l'API),
 * filtrées et triées dans le navigateur. Les filtres vivent dans l'adresse (?q=, ?genre=, ?bpm=, ?sort=) :
 * les liens de l'accueil (« /web/catalogue?genre=Trap ») et les liens partagés tombent sur la bonne sélection.
 */
const SORTS: { id: Sort; label: string }[] = [
  { id: "recent", label: "Récentes" },
  { id: "price-asc", label: "Prix croissant" },
  { id: "bpm-asc", label: "BPM croissant" },
  { id: "bpm-desc", label: "BPM décroissant" },
];
/** Prods affichées d'un coup ; « Voir plus » en ajoute autant. */
const STEP = 30;

const sameGenre = (a: string | null, b: string) => a !== null && a.toLowerCase() === b.toLowerCase();

const chip = (active: boolean) =>
  cn(
    "h-9 shrink-0 whitespace-nowrap rounded-full border px-4 text-[13px] transition-colors",
    active ? "border-accent bg-accent-soft text-fg" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
  );

function CatalogueContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { beats, error, retry, loading } = useCatalog();

  const [query, setQuery] = useState(() => params?.get("q") ?? "");
  const [genre, setGenre] = useState<string | null>(() => params?.get("genre") || null);
  const [bpm, setBpm] = useState<BpmRange>(() => {
    const v = params?.get("bpm");
    return BPM_RANGES.some((r) => r.id === v) ? (v as BpmRange) : "all";
  });
  const [sort, setSort] = useState<Sort>(() => {
    const v = params?.get("sort");
    return SORTS.some((s) => s.id === v) ? (v as Sort) : "recent";
  });
  const [shown, setShown] = useState(STEP);

  // L'adresse suit les filtres, sans empiler l'historique.
  useEffect(() => {
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (query.trim()) p.set("q", query.trim());
      if (genre) p.set("genre", genre);
      if (bpm !== "all") p.set("bpm", bpm);
      if (sort !== "recent") p.set("sort", sort);
      const qs = p.toString() ? `?${p.toString()}` : "";
      if (qs !== window.location.search) router.replace(`/web/catalogue${qs}`, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [query, genre, bpm, sort, router]);

  // Nouveau filtre : on repart des premières prods.
  useEffect(() => setShown(STEP), [query, genre, bpm, sort]);

  const genres = useMemo(() => {
    const list = beats ? genresOf(beats) : [];
    // Genre venu d'un lien mais absent du catalogue : on l'affiche quand même pour pouvoir le retirer.
    return genre && !list.some((g) => sameGenre(genre, g)) ? [genre, ...list] : list;
  }, [beats, genre]);
  const results = useMemo(() => (beats ? filterBeats(beats, { query, genre, bpm, sort }) : []), [beats, query, genre, bpm, sort]);
  const filtering = query.trim() !== "" || genre !== null || bpm !== "all";
  const reset = () => {
    setQuery("");
    setGenre(null);
    setBpm("all");
  };

  return (
    <div className="container-site pt-10 sm:pt-14">
      <PageTitle eyebrow="Catalogue" title="Toutes les prods" text="Écoute les extraits, filtre par genre et tempo, prends ta licence en un clic." />

      {error ? (
        <div role="alert" className="card mt-10 flex flex-col items-center gap-4 px-6 py-16 text-center">
          <p className="font-medium">{error}</p>
          <p className="text-[14px] text-fg-muted">Relance, ça repart.</p>
          <Button variant="secondary" onClick={retry}>
            Réessayer
          </Button>
        </div>
      ) : loading || !beats ? (
        <div className="mt-10">
          <TrackListSkeleton rows={8} />
        </div>
      ) : beats.length === 0 ? (
        <div className="card mt-10 flex flex-col items-center gap-4 px-6 py-16 text-center">
          <p className="text-[22px] font-semibold">Les prods arrivent</p>
          <p className="max-w-md text-[14px] text-fg-muted">Le catalogue se remplit. En attendant, fais composer ta prod sur mesure.</p>
          <ButtonLink href="/web/prodsurmesure" variant="secondary">
            Prod sur mesure
          </ButtonLink>
        </div>
      ) : (
        <>
          <div className="mt-10 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative block flex-1">
                <span className="sr-only">Rechercher une prod</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-faint" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Un titre, un genre, un BPM…"
                  className="field pl-11"
                />
              </label>
              <select value={bpm} onChange={(e) => setBpm(e.target.value as BpmRange)} className="field sm:w-44" aria-label="Tempo">
                {BPM_RANGES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id === "all" ? "Tous les BPM" : `${r.label} BPM`}
                  </option>
                ))}
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field sm:w-48" aria-label="Trier">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {genres.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Genres">
                <button type="button" onClick={() => setGenre(null)} className={chip(genre === null)} aria-pressed={genre === null}>
                  Tous
                </button>
                {genres.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGenre(sameGenre(genre, g) ? null : g)}
                    className={chip(sameGenre(genre, g))}
                    aria-pressed={sameGenre(genre, g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <p className="meta">
              {results.length} prod{results.length > 1 ? "s" : ""}
            </p>
            {filtering && (
              <button type="button" onClick={reset} className="text-[13px] text-fg-muted hover:text-fg">
                Effacer les filtres
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="card mt-4 flex flex-col items-center gap-4 px-6 py-16 text-center">
              <p className="font-medium">Aucune prod ne colle à ta recherche</p>
              <p className="text-[14px] text-fg-muted">Élargis tes filtres et trouve ton prochain son.</p>
              <Button variant="secondary" onClick={reset}>
                Effacer les filtres
              </Button>
            </div>
          ) : (
            <>
              <TrackList beats={results.slice(0, shown)} className="mt-4" />
              {results.length > shown && (
                <div className="mt-6 flex justify-center">
                  <Button variant="secondary" onClick={() => setShown((n) => n + STEP)}>
                    Voir plus
                  </Button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="container-site pt-10 sm:pt-14">
          <TrackListSkeleton rows={8} />
        </div>
      }
    >
      <CatalogueContent />
    </Suspense>
  );
}
