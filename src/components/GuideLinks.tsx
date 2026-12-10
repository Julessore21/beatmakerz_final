import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionBar } from "@/components/ui/SectionBar";

/** Des guides en grands liens, au bas d'une page qui parle du même sujet. */
export function GuideLinks({ title, guides, id, className }: { title: string; guides: readonly { href: string; question: string }[]; id?: string; className?: string }) {
  return (
    <nav id={id} aria-label={title} className={className}>
      <SectionBar tag={title} />
      <ul className="divide-y divide-line border-b border-line">
        {guides.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="group flex items-center justify-between gap-6 py-5 text-[18px] font-medium tracking-[-0.01em] text-fg-muted transition-colors hover:text-fg sm:text-[20px]">
              {g.question}
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
