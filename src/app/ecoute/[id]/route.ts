import { API_URL } from "@/lib/apiUrl";
import { HEAD_BYTES, rangeOf, soundStart } from "@/lib/extrait";

/**
 * L'extrait d'une prod, à écouter : le fichier de l'API, servi à partir de son vrai début (`lib/extrait.ts`), morceau par
 * morceau comme le demandent les navigateurs (Safari n'écoute rien sans « Range »).
 */
export const dynamic = "force-dynamic";

const refuse = (status: number, headers?: HeadersInit) => new Response(null, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[\w-]{1,64}$/.test(id)) return refuse(404);
  try {
    const first = await fetch(`${API_URL}/beats/${id}/stream/preview`, { headers: { Range: `bytes=0-${HEAD_BYTES - 1}` }, cache: "no-store" });
    if (!first.ok) return refuse(first.status === 404 ? 404 : 502);
    const head = new Uint8Array(await first.arrayBuffer());
    const total = Number(first.headers.get("content-range")?.split("/")[1] ?? head.length);
    const start = soundStart(head);
    const size = total - start;
    if (!(size > 0)) return refuse(502);

    const asked = request.headers.get("range");
    const range = rangeOf(asked, size);
    if (!range) return refuse(416, { "Content-Range": `bytes */${size}` });
    // `first.url` : l'adresse signée du fichier, où l'API vient de nous mener.
    const part = await fetch(first.url, { headers: { Range: `bytes=${start + range.from}-${start + range.to}` }, cache: "no-store" });
    if (part.status !== 206) return refuse(502);
    return new Response(part.body, {
      status: asked ? 206 : 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(range.to - range.from + 1),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=3600",
        "X-Robots-Tag": "noindex",
        ...(asked ? { "Content-Range": `bytes ${range.from}-${range.to}/${size}` } : {}),
      },
    });
  } catch (e) {
    console.error(`[ecoute] ${id}`, e);
    return refuse(502);
  }
}
