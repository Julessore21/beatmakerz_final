"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchAllBeats, type Beat } from "@/lib/catalog";

/** Le catalogue, chargé une fois pour tout le site (accueil, catalogue, fiche), rechargé à la demande. */
let cache: Promise<Beat[]> | null = null;

/**
 * initial : la liste envoyée avec la page par le serveur. Elle s'affiche dès le premier rendu (les titres sont
 * dans le HTML), puis le navigateur relit le catalogue une fois par visite, comme avant : une prod publiée
 * depuis le dernier rendu du serveur apparaît, et une API qui ne répond pas n'efface jamais la liste déjà là.
 */
export function useCatalog(initial?: Beat[] | null) {
  const [beats, setBeats] = useState<Beat[] | null>(initial ?? null);
  const [error, setError] = useState<string | null>(null);
  const hasInitial = Boolean(initial);

  const load = useCallback(
    (fresh = false) => {
      if (fresh || !cache) cache = fetchAllBeats();
      setError(null);
      const p = cache;
      p.then((list) => cache === p && setBeats(list)).catch(() => {
        if (cache === p) cache = null;
        if (!hasInitial) setError("Le catalogue ne répond pas pour le moment.");
      });
    },
    [hasInitial],
  );

  useEffect(() => load(), [load]);

  return { beats, error, retry: () => load(true), loading: beats === null && !error };
}
