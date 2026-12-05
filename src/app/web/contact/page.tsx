"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SITE } from "@/lib/site";
import { FadeUp } from "@/components/fx/Reveal";
import { LiveClock } from "@/components/fx/LiveClock";
import { FormError, LineField } from "@/components/ui/LineField";
import { PageHero } from "@/components/ui/PageHero";
import { pill } from "@/components/ui/Pill";

/**
 * Le formulaire prépare le mail dans la messagerie de l'artiste : le message part de son adresse
 * et arrive directement dans la boîte de Beatmakerz (rien ne se perd dans une base que personne ne lit).
 */
export default function ContactPage() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 10) return setError("Écris quelques mots de plus (10 caractères au moins).");
    setError(null);
    const body = `${message.trim()}\n\n${name.trim() ? `— ${name.trim()}` : ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject.trim() || "Message depuis le site")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero
        tag="Contact"
        wide
        lines={["Une question ?", "Écris-nous."]}
        text={
          <p>
            Une commande, une licence, une exclusivité, un téléchargement qui bloque :{" "}
            <span className="text-fg-faint">on répond par mail, en général dans la journée.</span>
          </p>
        }
      />

      <div className="container-site mt-20 grid items-start gap-14 sm:mt-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <FadeUp className="min-w-0 space-y-12">
          <div>
            <p className="eyebrow">[ Par mail ]</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 block text-[clamp(22px,2.4vw,32px)] font-medium tracking-[-0.03em] underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors [overflow-wrap:anywhere] hover:decoration-accent"
            >
              {SITE.email}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-line pt-8">
            <div>
              <p className="eyebrow">[ Heure à Paris ]</p>
              <LiveClock className="mt-3 block font-mono text-[12px] uppercase tracking-[0.12em] text-fg-muted" />
            </div>
            <div>
              <p className="eyebrow">[ Réponse ]</p>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.12em] text-fg-muted">Par mail, en général dans la journée</p>
            </div>
          </div>
          <div className="border-t border-line pt-8">
            <p className="eyebrow">[ Sur les réseaux ]</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { href: SITE.socials.tiktok, label: "TikTok" },
                { href: SITE.socials.instagram, label: "Instagram" },
                { href: SITE.socials.youtube, label: "YouTube" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={pill("line")}>
                  [ {s.label} ]
                </a>
              ))}
            </div>
          </div>
        </FadeUp>

        <FadeUp className="min-w-0" delay={0.15}>
          <form onSubmit={submit} className="space-y-8 rounded-[28px] border border-line-strong bg-ink-800 p-6 sm:p-9" noValidate aria-label="Écrire un message">
            <LineField label="Ton nom (ou nom d’artiste)" n="01">
              <input className="field-line" value={name} onChange={(e) => setName(e.target.value.slice(0, 100))} autoComplete="name" />
            </LineField>
            <LineField label="Sujet" n="02">
              <input className="field-line" value={subject} onChange={(e) => setSubject(e.target.value.slice(0, 200))} placeholder="Ma commande, une exclusivité…" />
            </LineField>
            <LineField label="Message" n="03" hint={`${message.length} / 5000`}>
              <textarea className="field-line min-h-[180px]" value={message} onChange={(e) => setMessage(e.target.value.slice(0, 5000))} />
            </LineField>
            {error && <FormError>{error}</FormError>}
            <div>
              <button type="submit" className={pill("solid", "w-full", "lg")}>
                <Send className="h-4 w-4" />[ Ouvrir dans ma messagerie ]
              </button>
              <p className="mt-3 text-center text-[13px] text-fg-faint">Ton message s’ouvre dans ta messagerie, prêt à partir.</p>
            </div>
          </form>
        </FadeUp>
      </div>
    </>
  );
}
