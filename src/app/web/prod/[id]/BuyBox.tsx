"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Link2, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cheapest, FORMAT_LABEL, type Beat, type BeatPrice } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useOffers } from "@/lib/useOffers";
import { cn } from "@/lib/cn";

/** Prix lisible d'une licence, ou null s'il manque ou ne se lit pas (jamais « — », jamais « 0 € »). */
function priceLabel(p: BeatPrice): string | null {
  if (!(p.priceCents > 0)) return null;
  try {
    return formatPrice(p.priceCents, p.currency);
  } catch {
    return null;
  }
}

const outline =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-line-strong px-4 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-white/[0.06]";

/**
 * Bloc d'achat de la fiche : les licences au prix renvoyé par l'API, le panier, la prod sur mesure.
 * Une licence sans vrai prix n'est pas proposée.
 */
export function BuyBox({ beat }: { beat: Beat }) {
  const { licenses } = useOffers();
  const { lines, add, open } = useCart();
  const offers = beat.prices.filter((p) => priceLabel(p) !== null);
  const inCart = lines.find((l) => l.beatId === beat.id);
  const [chosen, setChosen] = useState<BeatPrice | null>(() => (inCart && offers.find((p) => p.licenseTypeId === inCart.licenseTypeId)) || cheapest({ prices: offers }));
  const [copied, setCopied] = useState(false);
  const price = chosen ? priceLabel(chosen) : null;
  const added = !!chosen && lines.some((l) => l.beatId === beat.id && l.licenseTypeId === chosen.licenseTypeId);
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
    <section id="acheter" aria-labelledby="acheter-titre" className="scroll-mt-28 rounded-[28px] border border-line bg-[#191926] p-5 sm:p-7">
      <h2 id="acheter-titre" className="text-[13px] font-bold uppercase tracking-[0.14em] text-fg-muted">
        Choisis ta licence
      </h2>

      {chosen && price ? (
        <>
          <div className="mt-4 grid gap-2" role="radiogroup" aria-labelledby="acheter-titre">
            {offers.map((p) => {
              const on = chosen.licenseTypeId === p.licenseTypeId;
              return (
                <button
                  key={p.licenseTypeId}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setChosen(p)}
                  className={cn(
                    "flex min-h-[52px] items-center justify-between gap-4 rounded-2xl border px-4 py-2 text-left transition-colors",
                    on ? "border-accent bg-accent-soft" : "border-line hover:border-line-strong",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-full border", on ? "border-accent" : "border-line-strong")}>
                      {on && <span className="h-2 w-2 rounded-full bg-accent" />}
                    </span>
                    <span className="font-semibold uppercase tracking-[0.04em]">Licence {p.code}</span>
                  </span>
                  <span className="font-mono text-[15px] tabular-nums">{priceLabel(p)}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => (added ? open() : void add(beat, chosen))}
            aria-label={added ? `${beat.title} est dans le panier : ouvrir le panier` : `Ajouter ${beat.title} au panier, licence ${chosen.code}, ${price}`}
            className={cn(
              "mt-5 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold uppercase tracking-[0.08em] transition-[background-color,transform] duration-150 active:scale-[0.98]",
              added ? "border border-accent/40 bg-accent-soft text-fg hover:bg-accent/25" : "bg-brand text-white shadow-[0_10px_30px_rgba(79,43,212,0.35)] hover:bg-brand-hover",
            )}
          >
            {added ? <Check className="h-5 w-5" strokeWidth={2.5} /> : <Plus className="h-5 w-5" strokeWidth={2.5} />}
            {added ? (
              "Dans le panier"
            ) : (
              <>
                Ajouter au panier <span className="font-mono tabular-nums">· {price}</span>
              </>
            )}
          </button>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href="/web/panier" className={outline}>
              <ShoppingBag className="h-4 w-4" />
              Voir le panier
            </Link>
            <button type="button" onClick={() => void share()} className={outline}>
              {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
              {copied ? "Lien copié" : "Partager"}
            </button>
          </div>

          <ul className="mt-6 space-y-2.5 text-[14px] text-fg-muted">
            {files.length > 0 && <Point>Fichiers : {files.map((f) => FORMAT_LABEL[f] ?? f).join(" + ")}</Point>}
            <Point>Usage commercial : streaming, clips, scène</Point>
            <Point>Non exclusive, revente de la prod interdite</Point>
            <Point>Téléchargement dans ton compte dès le paiement</Point>
          </ul>
        </>
      ) : (
        <div className="mt-4">
          <p className="font-semibold uppercase">Pas encore en vente</p>
          <p className="mt-1 text-[14px] text-fg-muted">Les fichiers de cette prod arrivent. En attendant, tu peux demander ta prod sur mesure.</p>
        </div>
      )}

      <div className="mt-6 border-t border-line pt-5">
        <p className="text-[13px] font-bold uppercase tracking-[0.12em]">Un son fait pour toi ?</p>
        <p className="mt-1.5 text-[14px] text-fg-muted">On compose ta prod à partir de tes références : exclusive, jamais remise en vente.</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-6">
          <Link href="/web/prodsurmesure" className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-brand-lavender transition-colors hover:text-fg">
            Prod sur mesure
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/web/contact" className="inline-flex min-h-[44px] items-center text-[13px] text-fg-muted underline underline-offset-4 hover:text-fg">
            Cette prod en exclusivité ? Écris-nous
          </Link>
        </div>
      </div>
    </section>
  );
}

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
      <span>{children}</span>
    </li>
  );
}
