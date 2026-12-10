import Link from "next/link";
import { ABOUT, GUIDE_GROUPS, GUIDES_PAGE, LEGAL, NAV, SITE } from "@/lib/site";
import { FooterCol } from "./FooterCol";

/** Sur mobile, chaque lien fait au moins 44 px de haut : une cible facile à toucher au doigt. Jamais coupé en deux lignes. */
const link = "inline-flex min-h-[44px] items-center whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-white underline-offset-[6px] hover:underline sm:min-h-0";

/** Le pied de page : un grand bloc violet, le nom en très grand, les liens en mono entre crochets. */
export function Footer() {
  return (
    <footer className="mt-32 bg-accent-deep text-white">
      <div className="container-site pb-8 pt-14 sm:pt-20">
        <div className="grid border-t border-white/25 sm:grid-cols-2 sm:gap-10 sm:border-0 lg:grid-cols-3 xl:grid-cols-[repeat(5,auto)] xl:justify-between">
          <FooterCol title="Navigation">
            {[...NAV, ABOUT].map((n) => (
              <Link key={n.href} href={n.href} className={link}>
                [ {n.label} ]
              </Link>
            ))}
          </FooterCol>
          <FooterCol title="Contact">
            <a href={`mailto:${SITE.email}`} className={`${link} normal-case tracking-[0.04em]`}>
              [ {SITE.email} ]
            </a>
            <Link href="/web/contact" className={link}>
              [ Écrire un message ]
            </Link>
            <Link href="/web/account" className={link}>
              [ Mon compte ]
            </Link>
          </FooterCol>
          <FooterCol title="Réseaux">
            <a href={SITE.socials.tiktok} target="_blank" rel="noreferrer" className={link}>
              [ TikTok ]
            </a>
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" className={link}>
              [ Instagram ]
            </a>
            <a href={SITE.socials.youtube} target="_blank" rel="noreferrer" className={link}>
              [ YouTube ]
            </a>
          </FooterCol>
          <FooterCol title="Légal">
            {LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className={link}>
                [ {l.label} ]
              </Link>
            ))}
          </FooterCol>
          <FooterCol title="Guides">
            <Link href={GUIDES_PAGE} className={link}>
              [ Tous les guides ]
            </Link>
            {GUIDE_GROUPS.map((g) => (
              <Link key={g.id} href={`${GUIDES_PAGE}#${g.id}`} className={link}>
                [ {g.title} ]
              </Link>
            ))}
          </FooterCol>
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
