import Link from "next/link";
import { GUIDES, LEGAL, NAV, SITE } from "@/lib/site";

/** Sur mobile, chaque lien fait au moins 44 px de haut : une cible facile à toucher au doigt. */
const link = "inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-white underline-offset-[6px] hover:underline sm:min-h-0";

/** Le pied de page : un grand bloc violet, le nom en très grand, les liens en mono entre crochets. */
export function Footer() {
  return (
    <footer className="mt-32 bg-accent-deep text-white">
      <div className="container-site pb-8 pt-14 sm:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <Col title="Navigation">
            {[...NAV].map((n) => (
              <Link key={n.href} href={n.href} className={link}>
                [ {n.label} ]
              </Link>
            ))}
          </Col>
          <Col title="Contact">
            <a href={`mailto:${SITE.email}`} className={`${link} normal-case tracking-[0.04em]`}>
              [ {SITE.email} ]
            </a>
            <Link href="/web/contact" className={link}>
              [ Écrire un message ]
            </Link>
            <Link href="/web/account" className={link}>
              [ Mon compte ]
            </Link>
          </Col>
          <Col title="Réseaux">
            <a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" className={link}>
              [ TikTok ]
            </a>
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className={link}>
              [ Instagram ]
            </a>
            <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className={link}>
              [ YouTube ]
            </a>
          </Col>
          <Col title="Légal">
            {LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className={link}>
                [ {l.label} ]
              </Link>
            ))}
          </Col>
          <Col title="Guides" wide>
            {GUIDES.map((g) => (
              <Link key={g.href} href={g.href} className={link}>
                [ {g.label} ]
              </Link>
            ))}
          </Col>
        </div>

        {/* Le nom remplit exactement la largeur, quelle que soit l'écran. */}
        <svg viewBox="0 0 1000 132" className="mt-16 block w-full select-none sm:mt-24" aria-hidden="true">
          <text x="0" y="118" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor" style={{ fontFamily: "var(--font-geist-sans)", fontWeight: 600, fontSize: 158, letterSpacing: "-0.04em" }}>
            BEATMAKERZ
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/25 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-white sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Beatmakerz</span>
          <span>Paiement sécurisé par Stripe</span>
          <span>Tous droits réservés</span>
        </div>
      </div>
    </footer>
  );
}

/** Une colonne de liens ; « wide » : toute la largeur, les liens à la suite (les guides). */
function Col({ title, wide = false, children }: { title: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2 lg:col-span-4" : undefined}>
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">{title}</p>
      <div className={`mt-4 flex flex-col items-start gap-x-6 gap-y-2.5 ${wide ? "sm:flex-row sm:flex-wrap" : ""}`}>{children}</div>
    </div>
  );
}
