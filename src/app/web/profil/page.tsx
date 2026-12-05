import { Suspense } from "react";
import { AuthForm } from "./AuthForm";

/** Rendu à la demande : l'adresse (?success=, ?next=…) est lue dès le serveur, la page entière (titre compris) part dans le HTML. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await searchParams;
  return (
    <Suspense>
      <AuthForm />
    </Suspense>
  );
}
