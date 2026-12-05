import { Tag } from "@/components/fx/Scramble";
import { cn } from "@/lib/cn";
import { BracketLink } from "./Pill";

/** La barre qui ouvre une section, comme « [ Sélection ] … [ Tout le catalogue ] » sur l'accueil. */
export function SectionBar({ tag, link, className }: { tag: string; link?: { href: string; label: string }; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-6 border-b border-line pb-4", className)}>
      <Tag className="eyebrow whitespace-nowrap text-fg-muted">{tag}</Tag>
      {link && <BracketLink href={link.href}>{link.label}</BracketLink>}
    </div>
  );
}
