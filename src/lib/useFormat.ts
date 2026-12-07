"use client";

import { useSyncExternalStore } from "react";

/**
 * Le format que le client préfère, MP3 ou WAV : choisi une fois sur une fiche, il suit dans le panier et passe en premier
 * dans le compte. Gardé dans ce navigateur seulement : les deux formats sont compris dans l'achat, rien ne dépend de ce choix.
 */
export type FileFormat = "mp3" | "wav";

const KEY = "bmz-format";
const listeners = new Set<() => void>();
/** Navigation privée sans stockage : le choix vit le temps de la visite. */
let memory: FileFormat = "mp3";

function read(): FileFormat {
  try {
    const saved = window.localStorage.getItem(KEY);
    return saved === "wav" || saved === "mp3" ? saved : memory;
  } catch {
    return memory;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function setFormat(format: FileFormat) {
  memory = format;
  try {
    window.localStorage.setItem(KEY, format);
  } catch {
    /* le choix reste en mémoire */
  }
  listeners.forEach((l) => l());
}

export const useFormat = () => useSyncExternalStore(subscribe, read, () => "mp3" as const);

/** Les fichiers d'un achat, celui que le client préfère en premier. */
export const preferredFirst = (files: readonly string[], format: FileFormat) => [...files].sort((a, b) => Number(b === format) - Number(a === format));
