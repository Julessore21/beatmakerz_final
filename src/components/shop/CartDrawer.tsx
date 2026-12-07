"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, Lock, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { FORMAT_LABEL } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useFormat } from "@/lib/useFormat";
import { FormError } from "@/components/ui/LineField";
import { pill } from "@/components/ui/Pill";
import { Cover } from "./Cover";
import { WaiverCheck } from "./WaiverCheck";

/** Le panier, glissé depuis la droite : ce qu'on achète, le total, le paiement. */
export function CartDrawer() {
  const { isOpen, close, lines, totalCents, currency, remove, checkout, error } = useCart();
  const router = useRouter();
  const format = useFormat();
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [waiver, setWaiver] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setMessage(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  const pay = async () => {
    setPaying(true);
    const r = await checkout();
    if (r === "login") {
      close();
      router.push("/web/profil?next=/web/panier&raison=paiement");
    } else if (r) setMessage(r);
    setPaying(false);
  };

  return (
    // Fermé : invisible et inerte (ni lu, ni atteint au clavier), après la fin de la glissade.
    <div
      className={isOpen ? "fixed inset-0 z-50" : "pointer-events-none fixed inset-0 z-50"}
      aria-hidden={!isOpen}
      inert={!isOpen}
      style={{ visibility: isOpen ? "visible" : "hidden", transition: `visibility 0s linear ${isOpen ? "0s" : "300ms"}` }}
    >
      <div onClick={close} className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Panier"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-ink-850 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg">
            [ Panier{lines.length > 0 && <span className="text-fg-muted"> · {String(lines.length).padStart(2, "0")}</span>} ]
          </p>
          <button type="button" onClick={close} className="grid h-10 w-10 place-items-center rounded-full text-fg-muted hover:bg-white/[0.06] hover:text-fg" aria-label="Fermer le panier">
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center px-6">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/[0.05]">
              <ShoppingBag className="h-6 w-6 text-fg-muted" />
            </span>
            <p className="mt-8 text-[40px] font-medium leading-[0.95] tracking-[-0.045em]">Ton panier est vide.</p>
            <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">Écoute le catalogue et ajoute les prods qui te parlent.</p>
            <Link href="/web/catalogue" onClick={close} className={pill("solid", "mt-8 self-start")}>
              [ Voir le catalogue ]
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((l, i) => (
                <li key={l.beatId} className="flex items-center gap-4 py-5">
                  <Cover id={l.beatId} url={l.coverUrl} title={l.title} genres={l.genres} className="h-16 w-16 shrink-0 rounded-[14px] border border-white/10" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-fg-faint">{String(i + 1).padStart(2, "0")}</p>
                    <Link href={`/web/prod/${l.beatId}`} onClick={close} className="block truncate text-[18px] font-medium tracking-[-0.02em] hover:underline hover:decoration-1 hover:underline-offset-4">
                      {l.title}
                    </Link>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                      Licence {l.licenseCode} · {FORMAT_LABEL[format]}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[16px] font-medium tabular-nums">{formatPrice(l.priceCents, l.currency)}</p>
                    <button
                      type="button"
                      onClick={() => void remove(l.beatId)}
                      className="mt-1 inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg"
                      aria-label={`Retirer ${l.title} du panier`}
                    >
                      [ Retirer ]
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-5 border-t border-line bg-ink-800 p-5 sm:p-6">
              <div className="flex items-end justify-between gap-4">
                <span className="eyebrow pb-1.5">Total TTC</span>
                <span className="text-[40px] font-medium leading-none tracking-[-0.045em] tabular-nums">{formatPrice(totalCents, currency)}</span>
              </div>
              {(message ?? error) && <FormError>{message ?? error}</FormError>}
              <WaiverCheck checked={waiver} onChange={setWaiver} />
              <button type="button" className={pill("solid", "w-full", "lg")} onClick={() => void pay()} disabled={paying || !waiver}>
                {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}[ Payer ]
              </button>
              <p className="text-center text-[12px] leading-relaxed text-fg-faint">Tes fichiers sont à télécharger dans ton compte dès le paiement reçu.</p>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">Paiement sécurisé par Stripe</p>
                <Link href="/web/panier" onClick={close} className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:text-fg">
                  [ Voir le panier ]
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
