import type { Metadata } from "next";
import { guidesGraph } from "@/lib/jsonld";
import { pageMetadata, PAGES } from "@/lib/seo";
import { GUIDE_GROUPS, GUIDES } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui/PageHero";

// Dans la page et non dans un layout : un layout passerait ses métadonnées à chaque guide.
export const metadata: Metadata = pageMetadata(PAGES.guides);

/** Tous les guides, rangés par thème : la page où mène le pied de page, au lieu de les y lister un par un. */
export default function GuidesPage() {
  return (
    <>
      <JsonLd data={guidesGraph(GUIDES)} />
      <PageHero
        tag="Guides"
        lines={["Avant de", "poser."]}
        text={
          <p>
            Acheter une prod, choisir sa licence, commander un son sur mesure : <span className="text-fg-faint">les réponses, thème par thème.</span>
          </p>
        }
        aside={
          <nav aria-label="Thèmes" className="mt-8 border-t border-line pt-6">
            <ol className="space-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
              {GUIDE_GROUPS.map((g, i) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="inline-flex min-h-[36px] items-center gap-3 text-fg-muted transition-colors hover:text-fg">
                    <span className="text-fg-faint">{String(i + 1).padStart(2, "0")}</span>
                    {g.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />
      <div className="container-site space-y-16 pt-20 sm:space-y-24 sm:pt-32">
        {GUIDE_GROUPS.map((g) => (
          <GuideLinks key={g.id} id={g.id} title={g.title} guides={g.guides} className="scroll-mt-28" />
        ))}
      </div>
    </>
  );
}
