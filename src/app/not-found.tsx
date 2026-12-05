import Link from "next/link";
import { pill } from "@/components/ui/Pill";
import { StatusPage } from "@/components/ui/StatusPage";

export default function NotFound() {
  return (
    <StatusPage
      tag="Erreur 404"
      lines={["Cette page", "n’existe pas."]}
      text={
        <p>
          Le lien est peut-être ancien. <span className="text-fg-faint">Les prods, elles, sont toujours là.</span>
        </p>
      }
    >
      <Link href="/web/catalogue" className={pill("solid", undefined, "lg")}>
        [ Voir le catalogue ]
      </Link>
    </StatusPage>
  );
}
