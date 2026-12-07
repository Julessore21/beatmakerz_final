"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Loader2, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { fetchDownloadUrl, fetchOrders, type Order, type PurchasedItem } from "@/lib/services/user-api";
import { FORMAT_LABEL } from "@/lib/catalog";
import { formatDate, formatPrice } from "@/lib/format";
import { preferredFirst, useFormat } from "@/lib/useFormat";
import { FadeUp } from "@/components/fx/Reveal";
import { FormError } from "@/components/ui/LineField";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";
import { SectionBar } from "@/components/ui/SectionBar";
import { Cover } from "@/components/shop/Cover";

const two = (n: number) => String(n).padStart(2, "0");

export default function AccountPage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace("/web/profil?next=/web/account");
      return;
    }
    fetchOrders()
      .then(setOrders)
      .catch(() => setError("Tes achats ne se chargent pas pour le moment."));
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated)
    return (
      <div className="grid min-h-[50vh] place-items-center" aria-busy="true">
        <Loader2 className="h-6 w-6 animate-spin text-fg-faint" aria-label="Chargement du compte" />
      </div>
    );

  const items = (orders ?? []).flatMap((o) => o.items.map((it) => ({ order: o, item: it })));


  return (
    <>
      <PageHero
        tag="Mon compte"
        lines={user?.displayName ? ["Salut", `${user.displayName}.`] : ["Mon", "compte."]}
        text={
          <p>
            Tes prods achetées, <span className="text-fg-faint">à télécharger quand tu veux.</span>
          </p>
        }
        aside={
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            {user?.email && <p className="font-mono text-[12px] tracking-[0.04em] text-fg-muted">{user.email}</p>}
            <button
              type="button"
              onClick={() => void logout().then(() => router.replace("/"))}
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-fg sm:min-h-0"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />[ Se déconnecter ]
            </button>
          </div>
        }
      />

      <section className="container-site pt-20 sm:pt-28" aria-labelledby="mes-prods">
        <h2 id="mes-prods" className="sr-only">
          Mes prods
        </h2>
        <SectionBar tag={orders && items.length ? `Mes prods · ${two(items.length)}` : "Mes prods"} link={{ href: "/web/catalogue", label: "Le catalogue" }} />
        {error ? (
          <FormError className="mt-8">{error}</FormError>
        ) : orders === null ? (
          <div className="divide-y divide-line" aria-busy="true" aria-label="Chargement de tes achats">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-5 py-7">
                <div className="skeleton h-20 w-20 rounded-[16px] sm:h-24 sm:w-24" />
                <div className="flex-1 space-y-3">
                  <div className="skeleton h-6 w-48" />
                  <div className="skeleton h-3 w-56" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <FadeUp className="py-16 sm:py-24">
            <p className="text-[clamp(36px,4.4vw,56px)] font-medium leading-[0.98] tracking-[-0.04em]">Pas encore d’achat.</p>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-fg-muted">Tes prods achetées apparaîtront ici, prêtes à télécharger.</p>
            <Link href="/web/catalogue" className={pill("solid", "mt-8")}>
              [ Voir le catalogue ]
            </Link>
          </FadeUp>
        ) : (
          <>
            <ul className="divide-y divide-line">
              {items.map(({ order, item }, i) => (
                <Purchase key={item._id} order={order} item={item} index={i} />
              ))}
            </ul>
            <p className="mt-2 border-t border-line pt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-fg-faint">
              Chaque lien de téléchargement est valable quelques minutes : un nouveau se crée à chaque clic.
            </p>
          </>
        )}
      </section>
    </>
  );
}

function Purchase({ order, item, index }: { order: Order; item: PurchasedItem; index: number }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const format = useFormat();
  const files = preferredFirst(item.files ?? ["mp3"], format);
  const title = item.beat?.title ?? "Prod";

  const download = async (type: string) => {
    setBusy(type);
    setError(null);
    try {
      window.location.href = await fetchDownloadUrl(order._id, item._id, type);
    } catch {
      setError("Le téléchargement ne démarre pas. Réessaie, ou écris-nous si ça continue.");
    } finally {
      setTimeout(() => setBusy(null), 1500);
    }
  };

  const meta = [`Licence ${item.license?.code ?? "—"}`, formatDate(order.createdAt), formatPrice(item.unitPriceCents, order.currency)].filter(Boolean).join(" · ");

  return (
    <li className="grid gap-5 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8">
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        <Cover id={item.beatId} url={item.beat?.coverUrl ?? null} title={title} genres={item.beat?.genres} className="h-20 w-20 shrink-0 rounded-[16px] border border-white/10 sm:h-24 sm:w-24 sm:rounded-[20px]" />
        <div className="min-w-0">
          <p className="font-mono text-[11px] tracking-[0.14em] text-fg-faint">{two(index + 1)}</p>
          <Link href={`/web/prod/${item.beatId}`} className="mt-1 block truncate text-[22px] font-medium leading-tight tracking-[-0.03em] hover:underline hover:decoration-1 hover:underline-offset-4 sm:text-[30px]">
            {title}
          </Link>
          <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-fg-muted">{meta}</p>
          {error && (
            <p role="alert" className="mt-2 text-[14px] text-fg">
              {error}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 sm:justify-end">
        {order.status === "refunded" ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">[ Remboursée ]</span>
        ) : !item.downloadable || files.length === 0 ? (
          <span className="max-w-[260px] text-[14px] text-fg-muted">Fichiers en préparation, écris-nous si ça dure.</span>
        ) : (
          files.map((f, i) => (
            <button key={f} type="button" onClick={() => void download(f)} disabled={busy !== null} className={pill(i === 0 ? "solid" : "line")} aria-label={`Télécharger ${title} en ${FORMAT_LABEL[f] ?? f.toUpperCase()}`}>
              {busy === f ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}[ {FORMAT_LABEL[f] ?? f.toUpperCase()} ]
            </button>
          ))
        )}
      </div>
    </li>
  );
}
