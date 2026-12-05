import { fetchCatalogForPage } from "@/lib/catalog";
import { pageMetadata, PAGES } from "@/lib/seo";
import { HomeView } from "./HomeView";

/** Le HTML de l'accueil se refait au plus toutes les 5 minutes, avec les prods du moment. */
export const revalidate = 300;

export const metadata = pageMetadata(PAGES.home);

export default async function Page() {
  return <HomeView initialBeats={await fetchCatalogForPage()} />;
}
