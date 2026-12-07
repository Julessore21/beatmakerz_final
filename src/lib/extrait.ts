/**
 * L'extrait d'une prod, rendu lisible. L'API coupe le MP3 au milieu de ses étiquettes (« TSSE… », « TXXX… ») : les
 * navigateurs refusent ce début. Et quand le fichier garde son image d'en-tête (« Xing », « Info »), elle annonce la durée
 * de la prod entière au lieu de celle de l'extrait. On cherche donc où commence vraiment le son. Pur et testé.
 */

/** Ce qu'on lit au début du fichier pour trouver le son (les étiquettes vues vont jusqu'à 12 Ko). */
export const HEAD_BYTES = 64 * 1024;

const KBPS_1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const KBPS_2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
const RATES: Record<number, number[]> = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };

/** Longueur de l'image MP3 (Layer III) qui commence ici, 0 si ce n'en est pas une. */
function frameLength(d: Uint8Array, at: number): number {
  const b1 = d[at + 1];
  const b2 = d[at + 2];
  if (d[at] !== 0xff || b1 === undefined || b2 === undefined || (b1 & 0xe0) !== 0xe0) return 0;
  const version = (b1 >> 3) & 3;
  const rate = RATES[version]?.[(b2 >> 2) & 3];
  const kbps = (version === 3 ? KBPS_1 : KBPS_2)[b2 >> 4];
  if (((b1 >> 1) & 3) !== 1 || !rate || !kbps) return 0;
  return Math.floor(((version === 3 ? 144 : 72) * kbps * 1000) / rate) + ((b2 >> 1) & 1);
}

/** Image d'en-tête, sans son : elle porte « Xing », « Info » ou « VBRI » dans ses premiers octets. */
function isHeaderFrame(d: Uint8Array, at: number): boolean {
  const head = String.fromCharCode(...d.subarray(at + 4, at + 48));
  return head.includes("Xing") || head.includes("Info") || head.includes("VBRI");
}

/** Le premier octet du son : cinq images MP3 qui se suivent, l'image d'en-tête sautée. 0 si on ne trouve rien (fichier laissé tel quel). */
export function soundStart(head: Uint8Array): number {
  for (let at = 0; at < head.length - 4; at++) {
    let end = at;
    let frames = 0;
    for (let len = frameLength(head, end); len && frames < 5; len = frameLength(head, end)) {
      end += len;
      frames++;
    }
    if (frames === 5) return isHeaderFrame(head, at) ? at + frameLength(head, at) : at;
  }
  return 0;
}

/** Le passage demandé par le navigateur (« bytes=0- », « bytes=100-199 », « bytes=-500 ») ; null s'il tombe hors du fichier. */
export function rangeOf(header: string | null, size: number): { from: number; to: number } | null {
  const m = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!m || (!m[1] && !m[2])) return { from: 0, to: size - 1 };
  const from = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const to = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return from < size && from <= to ? { from, to } : null;
}
