import { GuideList } from "@/components/GuidePage";

/** La liste à tirets d'un guide, dont chaque ligne s'ouvre sur quelques mots forts. */
export function GuidePoints({ items }: { items: { lead: string; text: React.ReactNode }[] }) {
  return (
    <GuideList
      items={items.map((it) => (
        <span key={it.lead}>
          <strong>{it.lead}</strong> {it.text}
        </span>
      ))}
    />
  );
}
