import { FadeUp, RevealLines } from "@/components/fx/Reveal";
import { Tag } from "@/components/fx/Scramble";
import { cn } from "@/lib/cn";

/**
 * L'ouverture d'une page, dans la langue de l'accueil : l'étiquette mono entre crochets, le titre géant
 * qui monte ligne à ligne, et à droite le texte d'appui (ou ce qu'on veut y poser).
 * size « xl » : la taille du « Des prods prêtes à poser. » ; « lg » : pour les titres longs.
 */
export function PageHero({
  tag,
  lines,
  text,
  aside,
  size = "xl",
  wide = false,
  className,
}: {
  tag: string;
  lines: string[];
  text?: React.ReactNode;
  aside?: React.ReactNode;
  size?: "xl" | "lg";
  /** Le titre prend toute la largeur, le texte passe dessous (titres longs). */
  wide?: boolean;
  className?: string;
}) {
  return (
    <header className={cn("container-site grid gap-10 pt-8 sm:pt-16", !wide && "lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16", className)}>
      <div className="min-w-0">
        <Tag className="eyebrow">{tag}</Tag>
        <RevealLines
          lines={lines}
          className={cn(
            "mt-6 font-medium [overflow-wrap:break-word]",
            size === "xl" ? "text-[clamp(56px,9.5vw,140px)] leading-[0.88] tracking-[-0.055em]" : "text-[clamp(44px,6.6vw,96px)] leading-[0.92] tracking-[-0.05em]",
          )}
        />
      </div>
      {(text || aside) && (
        <FadeUp className={cn("max-w-md", wide ? "lg:ml-[50%] lg:max-w-lg" : "lg:justify-self-end lg:pb-3")} delay={0.2}>
          {text && <div className="text-[20px] leading-[1.4] tracking-[-0.015em] sm:text-[22px]">{text}</div>}
          {aside}
        </FadeUp>
      )}
    </header>
  );
}
