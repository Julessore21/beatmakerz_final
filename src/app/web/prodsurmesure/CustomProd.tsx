"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { API_URL } from "@/lib/apiUrl";
import { formatPrice } from "@/lib/format";
import { SITE } from "@/lib/site";
import { useOffers } from "@/lib/useOffers";
import { cn } from "@/lib/cn";
import { FadeUp } from "@/components/fx/Reveal";
import { Tag } from "@/components/fx/Scramble";
import { DashList } from "@/components/ui/DashList";
import { FormError, LineField } from "@/components/ui/LineField";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";
import { StatusPage } from "@/components/ui/StatusPage";

const GENRES = ["Trap", "Drill", "Cloud", "Lofi", "Boom bap", "Afro", "R&B", "Rage", "Pop urbaine", "Autre"];
const MOODS = ["Sombre", "Mélancolique", "Énergique", "Planant", "Agressif", "Chill", "Épique", "Festif"];
const STEPS = 5;

export function CustomProd() {
  const params = useSearchParams();
  const { user } = useAuth();
  const { custom } = useOffers();
  const price = custom?.priceCents != null ? formatPrice(custom.priceCents, custom.currency) : null;

  const [genre, setGenre] = useState("");
  const [moods, setMoods] = useState<string[]>([]);
  const [bpm, setBpm] = useState("");
  const [key, setKey] = useState("");
  const [instruments, setInstruments] = useState("");
  const [brief, setBrief] = useState("");
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
  }, [user?.email, email]);

  if (params.get("success") === "true")
    return (
      <StatusPage
        tag="Brief reçu"
        lines={["C’est parti", "pour ta prod."]}
        text={
          <p>
            Paiement reçu et brief bien arrivé. <span className="text-fg-faint">On te recontacte par mail pour la suite et la livraison.</span>
          </p>
        }
        aside={
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            <p className="text-fg-faint">Une question en attendant</p>
            <a href={`mailto:${SITE.email}`} className="mt-3 inline-flex min-h-[44px] items-center normal-case tracking-[0.04em] text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
              {SITE.email}
            </a>
          </div>
        }
      >
        <Link href="/web/catalogue" className={pill("solid")}>
          [ Écouter le catalogue ]
        </Link>
      </StatusPage>
    );

  const toggleMood = (m: string) => setMoods((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : cur.length < 3 ? [...cur, m] : cur));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!genre) return setError("Choisis un genre.");
    if (brief.trim().length < 10) return setError("Décris ta prod en quelques mots (10 caractères au moins).");
    if (bpm && (!/^\d{2,3}$/.test(bpm) || Number(bpm) < 50 || Number(bpm) > 220)) return setError("Le tempo se donne entre 50 et 220 BPM.");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Il nous faut ton adresse mail pour te livrer la prod.");
    if (reference && !/^https?:\/\//i.test(reference.trim())) return setError("La référence doit être un lien (YouTube, TikTok, Spotify…).");
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/checkout/custom-prod`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          genre,
          style: moods.join(", ") || undefined,
          bpm: bpm || undefined,
          key: key.trim() || undefined,
          instruments: instruments.trim() || undefined,
          brief: brief.trim(),
          file: reference.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string };
      if (!res.ok || !data.url) throw new Error();
      window.location.href = data.url;
    } catch {
      setError("Le paiement ne se lance pas pour le moment. Réessaie dans un instant.");
      setBusy(false);
    }
  };

  // Le brief tel qu'il partira : il se remplit au fil des réponses.
  const recap: [string, string][] = [
    ["Genre", genre || "—"],
    ["Ambiance", moods.join(", ") || "—"],
    ["Tempo", bpm ? `${bpm} BPM` : "—"],
    ["Tonalité", key.trim() || "—"],
    ["Instruments", instruments.trim() || "—"],
    ["Référence", reference.trim() ? "Lien ajouté" : "—"],
    ["Mail", email.trim() || "—"],
  ];

  return (
    <>
      {params.get("canceled") === "true" && (
        <div className="container-site pt-6">
          <p role="status" className="border-l-2 border-line-strong py-2 pl-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-fg-muted">
            Paiement annulé, rien n’a été débité. Ton brief est à refaire ci-dessous.
          </p>
        </div>
      )}

      <PageHero
        tag="Prod sur mesure"
        lines={["Une prod", "faite pour", "ta voix."]}
        text={
          <p>
            Tu donnes le genre, le tempo, l’ambiance et tes références.{" "}
            <span className="text-fg-faint">On compose une prod rien que pour toi.</span>
          </p>
        }
        aside={
          <div className="mt-10 border-t border-line pt-6">
            {price && (
              <>
                <p className="eyebrow">La prod</p>
                <p className="mb-6 mt-3 text-[56px] font-medium leading-none tracking-[-0.045em] tabular-nums">{price}</p>
              </>
            )}
            <DashList items={["Licence exclusive : elle n’est vendue qu’à toi", "Contrat de cession fourni", "Jamais remise en vente sur le site", "Suivi par mail, du brief à la livraison"]} />
          </div>
        }
      />

      <form onSubmit={(e) => void submit(e)} noValidate className="container-site mt-20 grid items-start gap-12 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <div className="min-w-0">
          <Step n={1} title="Le genre" hint="Un seul">
            <WordChoices items={GENRES} isOn={(g) => genre === g} onPick={setGenre} size="lg" />
          </Step>

          <Step n={2} title="L’ambiance" hint={`Jusqu’à trois · ${moods.length}/3`}>
            <WordChoices items={MOODS} isOn={(m) => moods.includes(m)} onPick={toggleMood} size="md" />
          </Step>

          <Step n={3} title="Le son">
            <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              <LineField label="Tempo (BPM)">
                <input className="field-line" inputMode="numeric" value={bpm} onChange={(e) => setBpm(e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="140" />
              </LineField>
              <LineField label="Tonalité">
                <input className="field-line" value={key} onChange={(e) => setKey(e.target.value.slice(0, 12))} placeholder="Facultatif" />
              </LineField>
              <LineField label="Instruments">
                <input className="field-line" value={instruments} onChange={(e) => setInstruments(e.target.value.slice(0, 200))} placeholder="Piano, 808…" />
              </LineField>
            </div>
          </Step>

          <Step n={4} title="Ta prod en quelques mots">
            <LineField label="Le brief" hint={`${brief.length} / 2000`}>
              <textarea className="field-line" value={brief} onChange={(e) => setBrief(e.target.value.slice(0, 2000))} placeholder="Le thème du morceau, l’énergie, ce que tu veux entendre…" />
            </LineField>
            <LineField label="Une référence (lien)" className="mt-8">
              <input className="field-line" value={reference} onChange={(e) => setReference(e.target.value.slice(0, 500))} placeholder="https://youtube.com/…" inputMode="url" />
            </LineField>
          </Step>

          <Step n={5} title="Ton adresse mail" hint="Pour te livrer la prod">
            <LineField label="Adresse mail">
              <input className="field-line" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="toi@exemple.fr" />
            </LineField>
          </Step>
        </div>

        <FadeUp className="min-w-0 lg:sticky lg:top-28">
          <aside className="rounded-[28px] border border-line-strong bg-ink-800 p-6 sm:p-8" aria-label="Ton brief et le paiement">
            <Tag className="eyebrow" scramble={false}>
              Ton brief
            </Tag>
            <dl className="mt-6 space-y-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
              {recap.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
                  <dt className="text-fg-faint">{k} :</dt>
                  <dd className={cn("truncate", v === "—" ? "text-fg-faint" : "text-fg", k === "Mail" && "normal-case tracking-[0.04em]")}>{v}</dd>
                </div>
              ))}
            </dl>
            {price && (
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-6">
                <span className="eyebrow pb-2">Exclusive</span>
                <span className="text-[48px] font-medium leading-none tracking-[-0.045em] tabular-nums">{price}</span>
              </div>
            )}
            <div className="mt-8 space-y-4">
              {error && <FormError>{error}</FormError>}
              <button type="submit" disabled={busy} className={pill("solid", "w-full", "lg")}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                {price ? `[ Payer ${price} ]` : "[ Payer et envoyer ]"}
              </button>
              <p className="text-center text-[13px] leading-relaxed text-fg-faint">Paiement sécurisé par Stripe. Ton brief part avec le paiement.</p>
            </div>
          </aside>
        </FadeUp>
      </form>
    </>
  );
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-line pb-14 pt-6 first:pt-6 sm:pb-20">
      <legend className="sr-only">{title}</legend>
      <div aria-hidden="true" className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-fg-faint">
          {String(n).padStart(2, "0")} / {String(STEPS).padStart(2, "0")}
        </span>
        {hint && <span className="text-fg-faint">{hint}</span>}
      </div>
      <p aria-hidden="true" className="mt-4 text-[clamp(32px,3.6vw,48px)] font-medium leading-[1] tracking-[-0.04em]">
        {title}
      </p>
      <div className="mt-8">{children}</div>
    </fieldset>
  );
}

/** Des choix en grands mots, comme les genres de l'accueil : ce qui est choisi s'allume. */
function WordChoices({ items, isOn, onPick, size }: { items: string[]; isOn: (v: string) => boolean; onPick: (v: string) => void; size: "lg" | "md" }) {
  return (
    <div className={cn("flex flex-wrap items-baseline font-medium tracking-[-0.04em]", size === "lg" ? "gap-x-3 gap-y-1 text-[clamp(32px,4.4vw,60px)] leading-[1.05]" : "gap-x-2.5 gap-y-1 text-[clamp(24px,2.8vw,38px)] leading-[1.15]")}>
      {items.map((it, i) => {
        const on = isOn(it);
        return (
          // Le mot et sa barre ne se séparent pas : une ligne finit sur « / », jamais ne commence par.
          <span key={it} className={cn("inline-flex items-baseline whitespace-nowrap", size === "lg" ? "gap-x-3" : "gap-x-2.5")}>
            <button
              type="button"
              onClick={() => onPick(it)}
              aria-pressed={on}
              className={cn(
                "rounded-md transition-colors duration-200",
                on ? "text-fg underline decoration-accent decoration-[3px] underline-offset-[0.14em]" : "text-fg/45 hover:text-fg/80",
              )}
            >
              {it}
            </button>
            {i < items.length - 1 && (
              <span aria-hidden="true" className="text-fg/15">
                /
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
