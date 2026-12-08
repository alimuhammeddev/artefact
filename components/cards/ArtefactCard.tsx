import Image from "next/image";
import Link from "next/link";
import type { Artefact } from "@/lib/content/types";
import { cn } from "@/lib/utils";

type ArtefactCardProps = {
  artefact: Pick<
    Artefact,
    "slug" | "title" | "date" | "origin" | "image" | "catalogueNumber" | "maker" | "objectType"
  >;
  tone?: "light" | "dark";
  sizes?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
};

/**
 * Catalogue "plate": the object photographed against a neutral ground, with
 * tombstone information set below like a printed museum catalogue.
 */
export function ArtefactCard({
  artefact,
  tone = "light",
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw",
  headingLevel: H = "h3",
  className,
}: ArtefactCardProps) {
  const dark = tone === "dark";
  return (
    <article className={cn("group relative", className)}>
      <div
        className={cn(
          "relative aspect-4/5 overflow-hidden",
          dark ? "bg-[#2a2926]" : "bg-plate",
        )}
      >
        <Image
          src={artefact.image.src}
          alt={artefact.image.alt}
          fill
          sizes={sizes}
          className="object-contain p-[9%] transition-transform duration-[1.4s] ease-museum group-hover:scale-[1.05]"
        />
        <span
          className={cn(
            "absolute left-3 top-3 eyebrow text-[0.6rem] tabular-nums",
            dark ? "text-ivory/40" : "text-charcoal/40",
          )}
        >
          {artefact.catalogueNumber}
        </span>
      </div>
      <p className={cn("mt-4 eyebrow", dark ? "text-ivory/50" : "text-charcoal/50")}>
        {artefact.objectType}
      </p>
      <H className="mt-2 text-xl leading-tight md:text-2xl">
        <Link href={`/artefacts/${artefact.slug}`} className="after:absolute after:inset-0">
          <span className="link-draw">{artefact.title}</span>
        </Link>
      </H>
      <p className={cn("mt-1.5 text-sm leading-snug", dark ? "text-ivory/60" : "text-charcoal/60")}>
        {artefact.maker ? `${artefact.maker} · ` : ""}
        {artefact.date}
      </p>
    </article>
  );
}
