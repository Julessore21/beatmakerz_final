import { Suspense } from "react";
import { GuideLinks } from "@/components/GuideLinks";
import { GUIDES_SUR_MESURE } from "@/lib/site";
import { CustomProd } from "./CustomProd";

/** Rendu à la demande : l'adresse (?success=, ?next=…) est lue dès le serveur, la page entière (titre compris) part dans le HTML. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { success } = await searchParams;
  return (
    <>
      <Suspense>
        <CustomProd />
      </Suspense>
      {/* Une fois la prod payée, ces guides n'ont plus lieu d'être. */}
      {success !== "true" && <GuideLinks title="Avant de commander" guides={GUIDES_SUR_MESURE} all className="container-site mt-20 sm:mt-32" />}
    </>
  );
}
