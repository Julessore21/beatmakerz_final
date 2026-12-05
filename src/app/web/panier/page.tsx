"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart, type CartLine } from "@/context/CartContext";
import { useAudio } from "@/context/AudioPlayerContext";
import { cheapest, type Beat } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useCatalog } from "@/lib/useCatalog";
import { cn } from "@/lib/cn";
import { FadeUp } from "@/components/fx/Reveal";
import { Tag } from "@/components/fx/Scramble";
import { FormError } from "@/components/ui/LineField";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";
import { SectionBar } from "@/components/ui/SectionBar";
import { AddToCart } from "@/components/shop/AddToCart";
import { BeatCover } from "@/components/shop/BeatCover";
import { Cover } from "@/components/shop/Cover";
import { PlayToggle } from "@/components/shop/PlayToggle";
import { WaiverCheck } from "@/components/shop/WaiverCheck";

const two = (n: number) => String(n).padStart(2, "0");

export default function PanierPage() {
  const { lines, totalCents, currency, remove, checkout, isLoading, error } = useCart();
  const { isAuthenticated } = useAuth();
  const { beats } = useCatalog();
  const router = useRouter();
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [waiver, setWaiver] = useState(false);

  // Les prods du panier telles que le catalogue les connaît : pour les écouter et lire leur tempo.
  const known = useMemo(() => new Map((beats ?? []).map((b) => [b.id, b])), [beats]);
  const queue = useMemo(() => lines.map((l) => known.get(l.beatId)).filter((b): b is Beat => Boolean(b?.previewUrl)), [lines, known]);

  const pay = async () => {
    setPaying(true);
    setMessage(null);
    const r = await checkout();
    if (r === "login") router.push("/web/profil?next=/web/panier&raison=paiement");
    else if (r) setMessage(r);
    setPaying(false);
  };

  if (isLoading && lines.length === 0)
    return (
      <div aria-busy="true" aria-label="Chargement du panier">
        <PageHero tag="Panier" lines={["Ton", "panier."]} />
        <div className="container-site mt-16 space-y-6">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-5 border-t border-line pt-6">
              <div className="skeleton h-24 w-24 rounded-[18px]" />
              <div className="flex-1 space-y-3">
                <div className="skeleton h-6 w-48" />
                <div className="skeleton h-3 w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );

  if (lines.length === 0) return <EmptyCart beats={beats} />;

  const total = formatPrice(totalCents, currency);
  const count = `${lines.length} prod${lines.length > 1 ? "s" : ""}`;

  return (
    <>
      <PageHero
        tag={`Panier · ${two(lines.length)}`}
        lines={["Ton panier."]}
        size="lg"
        text={
          <p>
            {count}, prête{lines.length > 1 ? "s" : ""} à poser.{" "}
            <span className="text-fg-faint">Tu paies une fois, tes fichiers sont dans ton compte dès le paiement.</span>
          </p>
        }
      />

      <div className="container-site mt-12 grid items-start gap-12 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
        <section aria-label="Prods du panier" className="min-w-0">
          <SectionBar tag={count} link={{ href: "/web/catalogue", label: "Continuer mes achats" }} />
          <ul className="divide-y divide-line">
            {lines.map((l, i) => (
              <CartRow key={l.beatId} line={l} index={i} beat={known.get(l.beatId)} queue={queue} onRemove={() => void remove(l.beatId)} />
            ))}
          </ul>
        </section>

        <FadeUp className="min-w-0 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <aside className="rounded-[28px] border border-line-strong bg-ink-800 p-6 sm:p-8" aria-label="Récapitulatif et paiement">
            <Tag className="eyebrow" scramble={false}>
              Récapitulatif
            </Tag>
            <ul className="mt-6 space-y-2 font-mono text-[12px] uppercase tracking-[0.1em]">
              {lines.map((l) => (
                <li key={l.beatId} className="flex items-baseline gap-3">
                  <span className="min-w-0 truncate text-fg-muted">{l.title}</span>
                  <span aria-hidden="true" className="min-w-[1rem] flex-1 border-b border-dotted border-line-strong" />
                  <span className="tabular-nums text-fg">{formatPrice(l.priceCents, l.currency)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-6">
              <span className="eyebrow pb-2">Total TTC</span>
              <span className="text-[52px] font-medium leading-none tracking-[-0.045em] tabular-nums">{total}</span>
            </div>

            <div className="mt-8 space-y-5">
              {(message ?? error) && <FormError>{message ?? error}</FormError>}
              <WaiverCheck checked={waiver} onChange={setWaiver} />
              <button type="button" onClick={() => void pay()} disabled={paying || !waiver} className={pill("solid", "w-full", "lg")}>
                {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                {isAuthenticated ? `[ Payer ${total ?? ""} ]` : "[ Continuer vers le paiement ]"}
              </button>
              {!waiver && <p className="text-center text-[13px] text-fg-faint">Coche la case au-dessus pour payer.</p>}
              {!isAuthenticated && <p className="text-[14px] leading-relaxed text-fg-muted">Tu crées ton compte (ou tu te connectes) juste avant de payer : c’est là que tes fichiers t’attendront.</p>}
            </div>

            <p className="mt-8 flex items-center gap-2 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Paiement sécurisé par Stripe
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-fg-faint">
              En payant, tu acceptes les{" "}
              <Link href="/web/cgv" className="underline underline-offset-2 hover:text-fg">
                conditions de vente
              </Link>
              .
            </p>
          </aside>
        </FadeUp>
        <ol className="grid min-w-0 gap-8 border-t border-line pt-8 sm:grid-cols-3 sm:gap-6 lg:col-start-1 lg:-mt-6" aria-label="Après le paiement">
          {[
            ["Paiement", "Par carte, sécurisé par Stripe. Nous ne voyons jamais tes données bancaires."],
            ["Fichiers", "Le MP3, et le WAV quand la prod en a un, à télécharger dans ton compte dès le paiement."],
            ["Licence", "Usage commercial : streaming, clips, scène. Non exclusive, revente interdite."],
          ].map(([k, v], i) => (
            <li key={k}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
                {two(i + 1)} — <span className="text-fg">{k}</span>
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">{v}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/** Une prod du panier : sa pochette qu'on écoute sur place, son titre en grand, sa licence, son prix. */
function CartRow({ line, index, beat, queue, onRemove }: { line: CartLine; index: number; beat: Beat | undefined; queue: Beat[]; onRemove: () => void }) {
  const { track, isPlaying } = useAudio();
  const playing = !!beat && track?.id === beat.id && isPlaying;
  const meta = [`Licence ${line.licenseCode}`, line.genres?.[0], beat?.bpm ? `${beat.bpm} BPM` : null, beat?.key].filter(Boolean).join(" · ");
  const price = formatPrice(line.priceCents, line.currency);
  const removeButton = (
    <button
      type="button"
      onClick={onRemove}
      className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-fg sm:min-h-0"
      aria-label={`Retirer ${line.title} du panier`}
    >
      [ Retirer ]
    </button>
  );
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-6 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-6 sm:py-7">
      <div className="relative h-20 w-20 self-start sm:h-28 sm:w-28 sm:self-center">
        <Cover id={line.beatId} url={line.coverUrl} title={line.title} genres={line.genres} className={cn("h-full w-full rounded-[16px] border border-white/10 sm:rounded-[20px]", playing && "ring-2 ring-accent")} />
        {beat?.previewUrl && (
          <div className="absolute inset-0 grid place-items-center">
            <PlayToggle beat={beat} queue={queue} size="cover" />
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className="font-mono text-[11px] tracking-[0.14em] text-fg-faint">{two(index + 1)}</p>
        <Link href={`/web/prod/${line.beatId}`} className="mt-1 block truncate text-[22px] font-medium leading-tight tracking-[-0.03em] hover:underline hover:decoration-1 hover:underline-offset-4 sm:text-[32px]">
          {line.title}
        </Link>
        <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-fg-muted sm:truncate">{meta}</p>
        {/* Téléphone : le prix et « Retirer » passent sous le titre, la licence se lit en entier. */}
        <div className="mt-1 flex items-center justify-between gap-4 sm:hidden">
          <p className="text-[18px] font-medium tabular-nums tracking-[-0.01em]">{price}</p>
          {removeButton}
        </div>
      </div>
      <div className="hidden flex-col items-end gap-3 sm:flex">
        <p className="text-[22px] font-medium tabular-nums tracking-[-0.01em]">{price}</p>
        {removeButton}
      </div>
    </li>
  );
}

/** Panier vide : l'envie de remplir, avec les dernières prods à écouter tout de suite. */
function EmptyCart({ beats }: { beats: Beat[] | null }) {
  const latest = beats?.slice(0, 4) ?? null;
  return (
    <>
      <PageHero
        tag="Panier"
        lines={["Ton panier", "est vide."]}
        text={
          <p>
            Pas encore de prod.{" "}
            <span className="text-fg-faint">Écoute le catalogue et ajoute les prods qui te parlent : elles t’attendront ici.</span>
          </p>
        }
        aside={
          <Link href="/web/catalogue" className={pill("solid", "mt-8")}>
            [ Voir le catalogue ]
          </Link>
        }
      />

      {latest === null || latest.length > 0 ? (
        <section className="container-site pt-20 sm:pt-32" aria-label="Les dernières prods">
          <SectionBar className="mb-8" tag="Dernières prods" link={{ href: "/web/catalogue", label: "Tout écouter" }} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {latest === null
              ? Array.from({ length: 4 }, (_, i) => (
                  <div key={i}>
                    <div className="skeleton aspect-[4/5] w-full rounded-[20px]" />
                    <div className="skeleton mt-4 h-5 w-2/3" />
                  </div>
                ))
              : latest.map((b, i) => <LatestCard key={b.id} beat={b} index={i} queue={latest} />)}
          </div>
        </section>
      ) : null}
    </>
  );
}

function LatestCard({ beat, index, queue }: { beat: Beat; index: number; queue: Beat[] }) {
  const { track, isPlaying } = useAudio();
  const playing = track?.id === beat.id && isPlaying;
  const price = cheapest(beat);
  return (
    <FadeUp delay={index * 0.08} y={16}>
      <div className="group relative">
        <Link href={`/web/prod/${beat.id}`} aria-label={`Fiche de ${beat.title}`} className="block">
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
        {beat.previewUrl && <PlayToggle beat={beat} queue={queue} size="cover" tone="solid" className="absolute bottom-3 right-3" />}
      </div>
      <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
        <div className="w-full min-w-0 sm:w-auto">
          <p className="truncate text-[17px] font-medium tracking-[-0.01em]">{beat.title}</p>
          <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">{[beat.genres[0], beat.bpm ? `${beat.bpm} BPM` : null].filter(Boolean).join(" · ")}</p>
        </div>
        {price && <AddToCart beat={beat} />}
      </div>
    </FadeUp>
  );
}
