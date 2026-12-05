import { describe, expect, it } from "vitest";
import { cut, fitDescription, PAGES, pageMetadata, siteVerification } from "@/lib/seo";
import { absoluteUrl, SITE_URL } from "@/lib/site";

describe("référencement des pages", () => {
  it("chaque page a un titre de 60 caractères au plus et une description de 140 à 160", () => {
    for (const [name, p] of Object.entries(PAGES)) {
      expect(p.title.length, `${name} : titre « ${p.title} »`).toBeLessThanOrEqual(60);
      expect(p.description.length, `${name} : description (${p.description.length})`).toBeGreaterThanOrEqual(140);
      expect(p.description.length, `${name} : description (${p.description.length})`).toBeLessThanOrEqual(160);
    }
  });

  it("titres et descriptions sont uniques", () => {
    const list = Object.values(PAGES);
    expect(new Set(list.map((p) => p.title)).size).toBe(list.length);
    expect(new Set(list.map((p) => p.description)).size).toBe(list.length);
  });

  it("la canonical et l'Open Graph pointent sur l'adresse officielle avec www", () => {
    expect(SITE_URL).toBe("https://www.beatmakerz.fr");
    const m = pageMetadata(PAGES.faq);
    expect(m.alternates?.canonical).toBe("https://www.beatmakerz.fr/web/faq");
    expect(m.openGraph?.url).toBe("https://www.beatmakerz.fr/web/faq");
    expect(absoluteUrl("/")).toBe("https://www.beatmakerz.fr/");
    expect(pageMetadata(PAGES.panier).robots).toEqual({ index: false, follow: true });
    expect(pageMetadata(PAGES.catalogue).robots).toBeUndefined();
  });

  it("assemble une description qui tient en 160 caractères", () => {
    const d = fitDescription(["Une phrase de départ assez longue pour compter un peu.", "Une deuxième phrase qui ajoute du sens à la description.", "Une troisième phrase bien trop longue pour rentrer encore dans la limite fixée."]);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d.startsWith("Une phrase de départ")).toBe(true);
    expect(cut("Un titre beaucoup trop long pour tenir", 20).length).toBeLessThanOrEqual(20);
  });

  it("pose les codes de validation Google et Bing seulement s'ils sont fournis", () => {
    expect(siteVerification({})).toBeUndefined();
    expect(siteVerification({ NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: " abc " })).toEqual({ google: "abc" });
    expect(siteVerification({ NEXT_PUBLIC_BING_SITE_VERIFICATION: "XYZ" })).toEqual({ other: { "msvalidate.01": "XYZ" } });
  });
});
