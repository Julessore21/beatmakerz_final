import { describe, expect, it } from "vitest";
import type { Beat } from "@/lib/catalog";
import { FAQ_GROUPS } from "@/lib/faq";
import { aboutGraph, faqGraph, guidesGraph, jsonLdText, ORG_ID, productGraph, siteGraph } from "@/lib/jsonld";
import { GUIDE_GROUPS, GUIDES, guidesNear, SITE } from "@/lib/site";

const beat: Beat = {
  id: "b1",
  title: "Dark Melo",
  artist: "Beatmakerz",
  bpm: 110,
  key: "Am",
  genres: ["Trap"],
  moods: ["Sombre"],
  coverUrl: null,
  previewUrl: null,
  previewSeconds: 45,
  formats: ["mp3"],
  prices: [{ licenseTypeId: "lic", code: "Basic", priceCents: 999, currency: "eur" }],
  createdAt: null,
};

type Node = Record<string, unknown> & { "@type": string };
const graph = (d: Record<string, unknown>) => d["@graph"] as Node[];

describe("graphe JSON-LD", () => {
  it("décrit l'organisation et le site depuis site.ts, sur l'adresse www", () => {
    const [org, site] = graph(siteGraph());
    expect(org).toMatchObject({ "@type": "Organization", "@id": ORG_ID, name: "Beatmakerz", email: SITE.email, sameAs: Object.values(SITE.socials) });
    expect(site).toMatchObject({ "@type": "WebSite", url: "https://www.beatmakerz.fr/", publisher: { "@id": ORG_ID } });
    expect((site?.alternateName as string[]).at(-1)).toBe("beatmakerz.fr");
    expect(JSON.stringify(siteGraph())).not.toMatch(/address|founder|AggregateRating/);
  });

  it("donne à une prod son offre au vrai prix, en euros, sans note inventée", () => {
    const [product, crumbs] = graph(productGraph(beat));
    expect(product).toMatchObject({ "@type": "Product", name: "Dark Melo", sku: "b1", brand: { "@id": ORG_ID }, url: "https://www.beatmakerz.fr/web/prod/b1" });
    expect(product?.offers).toEqual([expect.objectContaining({ "@type": "Offer", price: "9.99", priceCurrency: "EUR", name: "Licence Basic" })]);
    expect(crumbs?.["@type"]).toBe("BreadcrumbList");
    expect(JSON.stringify(productGraph(beat))).not.toContain("AggregateRating");
    expect(JSON.stringify(productGraph({ ...beat, prices: [] }))).not.toContain("Offer");
  });

  it("reprend la FAQ affichée mot pour mot", () => {
    const items = FAQ_GROUPS.flatMap((g) => g.items);
    const faq = faqGraph(items) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq.mainEntity).toHaveLength(items.length);
    expect(faq.mainEntity[0]?.acceptedAnswer.text).toBe(items[0]?.a);
  });

  it("la page Guides liste chaque guide une fois, rangé dans un seul thème", () => {
    const [page, crumbs] = graph(guidesGraph(GUIDES)) as unknown as [{ mainEntity: { numberOfItems: number } }, { itemListElement: { name: string }[] }];
    expect(page.mainEntity.numberOfItems).toBe(GUIDES.length);
    expect(crumbs.itemListElement.map((c) => c.name)).toEqual(["Accueil", "Guides"]);
    const inGroups = GUIDE_GROUPS.flatMap((g) => g.guides.map((x) => x.href));
    expect(new Set(inGroups).size).toBe(inGroups.length);
    expect([...inGroups].sort()).toEqual(GUIDES.map((g) => g.href).sort());
  });

  it("un guide propose à lire les autres guides de son thème seulement", () => {
    const near = guidesNear("/web/guides/prods-lofi").map((g) => g.href);
    expect(near).toHaveLength(4);
    expect(near).not.toContain("/web/guides/prods-lofi");
    expect(near).toContain("/web/guides/beat-drill-premier-son");
  });

  it("la page À propos parle de l'organisation du site, avec les mêmes @id", () => {
    const [page, crumbs] = graph(aboutGraph()) as unknown as [{ "@type": string; mainEntity: { "@id": string } }, { itemListElement: { name: string }[] }];
    expect(page["@type"]).toBe("AboutPage");
    expect(page.mainEntity["@id"]).toBe(ORG_ID);
    expect(crumbs.itemListElement.map((c) => c.name)).toEqual(["Accueil", "À propos"]);
  });

  it("n'écrit jamais de « < » qui fermerait la balise script", () => {
    expect(jsonLdText({ name: "</script><b>" })).not.toContain("<");
  });
});
