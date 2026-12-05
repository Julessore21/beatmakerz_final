"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { pill } from "@/components/ui/Pill";
import { StatusPage } from "@/components/ui/StatusPage";

export default function SuccessPage() {
  const { refresh } = useCart();
  // L'API vide le panier à la confirmation du paiement : on le relit.
  useEffect(() => {
    const t = setTimeout(() => void refresh(), 1500);
    return () => clearTimeout(t);
  }, [refresh]);
  return (
    <StatusPage
      tag="Paiement reçu"
      lines={["Merci,", "c’est payé."]}
      text={
        <p>
          Tes prods sont dans ton compte, prêtes à télécharger.{" "}
          <span className="text-fg-faint">Si elles n’apparaissent pas tout de suite, recharge la page dans quelques secondes.</span>
        </p>
      }
      aside={
        <ol className="space-y-3 font-mono text-[11px] uppercase tracking-[0.14em]" aria-label="La suite">
          <li className="flex items-center gap-3 text-fg-muted">
            <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
            01 — Paiement reçu
          </li>
          <li className="flex items-center gap-3 text-fg">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            02 — Tes fichiers t’attendent
          </li>
          <li className="flex items-center gap-3 text-fg-faint">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-line-strong" />
            03 — Tu poses ta voix
          </li>
        </ol>
      }
    >
      <Link href="/web/account" className={pill("solid", undefined, "lg")}>
        [ Télécharger mes prods ]
      </Link>
      <Link href="/web/catalogue" className={pill("line", undefined, "lg")}>
        [ Continuer mes achats ]
      </Link>
    </StatusPage>
  );
}
