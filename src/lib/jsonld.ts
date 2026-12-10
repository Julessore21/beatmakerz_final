import { type Beat } from "./catalog";
import type { FaqItem } from "./faq";
import { beatSeo, type PageSeo } from "./seo";
import { ABOUT, absoluteUrl, GUIDES_PAGE, SITE, SITE_URL, type GuideLink } from "./site";

/**
 * Le graphe JSON-LD de Beatmakerz : des blocs reliés par des @id stables, tirés des seules données du site
 * (src/lib/site.ts, l'API, la FAQ). Rien d'inventé : pas d'adresse, de fondateur, de chiffre ni de note
 * que le site ne donne pas ; jamais d'AggregateRating sans vrais avis collectés sur le site.
 */
export const ORG_ID = `${SITE_URL}/#organisation`;
export const SITE_ID = `${SITE_URL}/#site`;

type Node = Record<string, unknown>;

/** Sur toutes les pages : l'organisation et le site. */
export function siteGraph(): Node {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        alternateName: [...SITE.alternateNames],
        url: absoluteUrl("/"),
        logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") },
        image: absoluteUrl("/opengraph-image"),
        description: SITE.identity,
        email: SITE.email,
        sameAs: Object.values(SITE.socials),
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE.email, url: absoluteUrl("/web/contact"), availableLanguage: ["fr"] },
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: absoluteUrl("/"),
        name: SITE.name,
        alternateName: [...SITE.siteAlternateNames],
        description: SITE.identity,
        inLanguage: "fr-FR",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** La fiche d'une prod : le produit et ses offres au vrai prix de l'API, et le fil d'Ariane visible (Catalogue). */
export function productGraph(beat: Beat): Node {
  const url = absoluteUrl(`/web/prod/${beat.id}`);
  const { description } = beatSeo(beat);
  const keywords = [...beat.genres, ...beat.moods, beat.bpm ? `${beat.bpm} BPM` : null, beat.key].filter(Boolean).join(", ");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#prod`,
        name: beat.title,
        description,
        url,
        sku: beat.id,
        image: [beat.coverUrl ?? `${url}/opengraph-image`],
        category: "Instrumentale (prod) pour rappeurs",
        ...(keywords ? { keywords } : {}),
        brand: { "@id": ORG_ID },
        ...(beat.prices.length
          ? {
              offers: beat.prices.map((p) => ({
                "@type": "Offer",
                name: `Licence ${p.code}`,
                price: (p.priceCents / 100).toFixed(2),
                priceCurrency: p.currency.toUpperCase(),
                availability: "https://schema.org/InStock",
                url,
                seller: { "@id": ORG_ID },
              })),
            }
          : {}),
      },
      breadcrumbs([
        { name: "Accueil", path: "/" },
        { name: "Catalogue", path: "/web/catalogue" },
        { name: beat.title, path: `/web/prod/${beat.id}` },
      ]),
    ],
  };
}

/** Le catalogue : une page de collection et la liste de ses prods, dans l'ordre affiché. */
export function catalogueGraph(beats: Beat[]): Node {
  const url = absoluteUrl("/web/catalogue");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: "Catalogue Beatmakerz",
    isPartOf: { "@id": SITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: beats.length,
      itemListElement: beats.map((b, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/web/prod/${b.id}`), name: b.title })),
    },
  };
}

/** La page Guides : une page de collection, ses guides dans l'ordre affiché, et son fil d'Ariane. */
export function guidesGraph(guides: readonly GuideLink[]): Node {
  const url = absoluteUrl(GUIDES_PAGE);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: "Guides Beatmakerz",
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: guides.length,
          itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(g.href), name: g.question })),
        },
      },
      breadcrumbs([
        { name: "Accueil", path: "/" },
        { name: "Guides", path: GUIDES_PAGE },
      ]),
    ],
  };
}

/** La page À propos : elle parle de l'organisation (mêmes @id que le reste du site), avec son fil d'Ariane. */
export function aboutGraph(): Node {
  const url = absoluteUrl(ABOUT.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "AboutPage", "@id": `${url}#page`, url, name: "À propos de Beatmakerz", inLanguage: "fr-FR", isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID }, mainEntity: { "@id": ORG_ID } },
      breadcrumbs([
        { name: "Accueil", path: "/" },
        { name: ABOUT.label, path: ABOUT.href },
      ]),
    ],
  };
}

/** La FAQ : exactement les questions et réponses affichées sur la page. */
export function faqGraph(items: FaqItem[]): Node {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/web/faq")}#faq`,
    url: absoluteUrl("/web/faq"),
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}

/** La page de contact. */
export function contactGraph(): Node {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${absoluteUrl("/web/contact")}#page`,
    url: absoluteUrl("/web/contact"),
    name: "Contact Beatmakerz",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
  };
}

/** Un guide : l'article signé Beatmakerz, ses questions telles qu'affichées, et son fil d'Ariane visible. */
export function guideArticleGraph({ page, headline, crumb, published, faq }: { page: PageSeo; headline: string; crumb: string; published: string; faq: FaqItem[] }): Node {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description: page.description,
        url,
        mainEntityOfPage: url,
        image: absoluteUrl("/opengraph-image"),
        datePublished: published,
        dateModified: page.updated,
        inLanguage: "fr-FR",
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": SITE_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        mainEntity: faq.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
      },
      breadcrumbs([
        { name: "Accueil", path: "/" },
        { name: "Guides", path: GUIDES_PAGE },
        { name: crumb, path: page.path },
      ]),
    ],
  };
}

function breadcrumbs(list: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: list.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

/** Le texte du bloc <script type="application/ld+json">, sans « < » qui pourrait fermer la balise. */
export const jsonLdText = (data: Node) => JSON.stringify(data).replace(/</g, "\\u003c");
