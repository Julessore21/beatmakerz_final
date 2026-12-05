import Link from "next/link";
import { pill } from "@/components/ui/Pill";
import { StatusPage } from "@/components/ui/StatusPage";

export default function CancelPage() {
  return (
    <StatusPage
      tag="Paiement annulé"
      lines={["Rien n’a", "été débité."]}
      text={
        <p>
          Ton panier t’attend. <span className="text-fg-faint">Tu peux reprendre quand tu veux.</span>
        </p>
      }
    >
      <Link href="/web/panier" className={pill("solid", undefined, "lg")}>
        [ Revenir au panier ]
      </Link>
      <Link href="/web/catalogue" className={pill("line", undefined, "lg")}>
        [ Voir le catalogue ]
      </Link>
    </StatusPage>
  );
}
