"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/cn";
import { FadeUp, RevealLines } from "@/components/fx/Reveal";
import { Tag } from "@/components/fx/Scramble";
import { DashList } from "@/components/ui/DashList";
import { FormError, LineField } from "@/components/ui/LineField";
import { pill } from "@/components/ui/Pill";

/** Les messages de l'API, en français. */
function explain(message: string, mode: "login" | "register"): string {
  if (/already in use/i.test(message)) return "Un compte existe déjà avec cette adresse. Connecte-toi.";
  if (/invalid credentials|unauthorized/i.test(message)) return "Adresse ou mot de passe incorrect.";
  if (/password/i.test(message) && /8|longer|short/i.test(message)) return "Le mot de passe doit faire au moins 8 caractères.";
  if (/displayName/i.test(message)) return "Ton nom d’artiste doit faire au moins 2 caractères.";
  if (/email/i.test(message)) return "Cette adresse mail n’est pas valide.";
  if (/fetch|network|failed/i.test(message)) return "Le serveur ne répond pas. Réessaie dans un instant.";
  return mode === "login" ? "Connexion impossible pour le moment." : "Inscription impossible pour le moment.";
}

/** Seules les adresses du site sont des destinations après connexion. */
const safeNext = (next: string | null) => (next && next.startsWith("/") && !next.startsWith("//") ? next : "/web/account");

export function AuthForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { login, register, isAuthenticated, isLoading } = useAuth();
  const forPayment = params.get("raison") === "paiement";
  const [mode, setMode] = useState<"login" | "register">(forPayment ? "register" : "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const next = safeNext(params.get("next"));

  useEffect(() => {
    if (!isLoading && isAuthenticated && !busy) router.replace(next);
  }, [isAuthenticated, isLoading, busy, next, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Cette adresse mail n’est pas valide.");
    if (password.length < 8) return setError("Le mot de passe doit faire au moins 8 caractères.");
    if (mode === "register" && name.trim().length < 2) return setError("Ton nom d’artiste doit faire au moins 2 caractères.");
    setBusy(true);
    try {
      if (mode === "login") await login({ email: email.trim(), password });
      else await register({ email: email.trim(), password, displayName: name.trim() });
      router.replace(next);
    } catch (err) {
      setError(explain(err instanceof Error ? err.message : "", mode));
      setBusy(false);
    }
  };

  return (
    <div className="container-site grid items-start gap-14 pt-8 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
      <div className="min-w-0 lg:sticky lg:top-28">
        <Tag className="eyebrow">{forPayment ? "Avant le paiement" : "Ton compte"}</Tag>
        <RevealLines
          key={mode}
          lines={mode === "login" ? ["Content de", "te revoir."] : ["Crée ton", "compte."]}
          className="mt-6 text-[clamp(56px,8.6vw,128px)] font-medium leading-[0.88] tracking-[-0.055em]"
        />
        <p className="mt-8 max-w-md text-[20px] leading-[1.4] tracking-[-0.015em] sm:text-[22px]">
          {forPayment ? (
            <>
              Ton panier est gardé. <span className="text-fg-faint">Il ne reste que cette étape avant le paiement.</span>
            </>
          ) : mode === "login" ? (
            <>
              Retrouve tes achats <span className="text-fg-faint">et tes téléchargements.</span>
            </>
          ) : (
            <>
              Tes prods achetées t’y attendront, <span className="text-fg-faint">à télécharger quand tu veux.</span>
            </>
          )}
        </p>

        {forPayment ? (
          <ol className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.14em]" aria-label="Étapes du paiement">
            <li className="flex items-center gap-2 text-fg-muted">
              <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
              01 Panier
            </li>
            <li aria-hidden="true" className="text-fg-faint">
              —
            </li>
            <li className="text-fg" aria-current="step">
              02 Compte
            </li>
            <li aria-hidden="true" className="text-fg-faint">
              —
            </li>
            <li className="text-fg-faint">03 Paiement</li>
          </ol>
        ) : (
          <DashList
            className="mt-10 border-t border-line pt-6"
            items={["Tes prods achetées, à télécharger quand tu veux", "Ton panier te suit quand tu te connectes", "Un compte seulement pour payer : l’écoute reste libre"]}
          />
        )}
      </div>

      <FadeUp className="min-w-0" delay={0.15}>
        <div className="rounded-[28px] border border-line-strong bg-ink-800 p-6 sm:p-9">
          <div className="grid grid-cols-2 rounded-full border border-line bg-ink-850 p-1" role="tablist" aria-label="Se connecter ou créer un compte">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => (setMode(m), setError(null))}
                className={cn("h-10 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors", mode === m ? "bg-fg text-ink" : "text-fg-muted hover:text-fg")}
              >
                {m === "login" ? "Se connecter" : "Créer un compte"}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => void submit(e)} className="mt-10 space-y-8" noValidate>
            {mode === "register" && (
              <LineField label="Nom d’artiste">
                <input className="field-line" value={name} onChange={(e) => setName(e.target.value)} autoComplete="nickname" placeholder="Ton blaze" />
              </LineField>
            )}
            <LineField label="Adresse mail">
              <input className="field-line" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" placeholder="toi@exemple.fr" />
            </LineField>
            <LineField label="Mot de passe" hint={mode === "register" ? "8 caractères minimum" : undefined}>
              <input
                className="field-line"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                placeholder={mode === "register" ? "8 caractères minimum" : undefined}
              />
            </LineField>
            {error && <FormError>{error}</FormError>}
            <button type="submit" className={pill("solid", "w-full", "lg")} disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "login" ? "[ Se connecter ]" : forPayment ? "[ Créer et continuer ]" : "[ Créer mon compte ]"}
            </button>
          </form>

          {mode === "login" && (
            <p className="mt-8 border-t border-line pt-6 text-[14px] text-fg-muted">
              Mot de passe oublié ?{" "}
              <Link href="/web/contact" className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent">
                Écris-nous
              </Link>
            </p>
          )}
          {mode === "register" && (
            <p className="mt-8 border-t border-line pt-6 text-[13px] leading-relaxed text-fg-muted">
              En créant ton compte, tu acceptes les{" "}
              <Link href="/web/cgu" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                conditions d’utilisation
              </Link>{" "}
              et la{" "}
              <Link href="/web/politique" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                politique de confidentialité
              </Link>
              .
            </p>
          )}
        </div>
      </FadeUp>
    </div>
  );
}
