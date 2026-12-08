import Image from "next/image";
import Link from "next/link";
import type { Exhibition } from "@/lib/content/types";
import { cn, formatDateRange } from "@/lib/utils";

const statusLabel = {
  current: "Now on view",
  upcoming: "Coming soon",
  past: "Past exhibition",
} as const;

export function StatusBadge({ status, className }: { status: Exhibition["status"]; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 eyebrow", className)}>
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          status === "current" && "bg-[#7f9a6b]",
          status === "upcoming" && "bg-umber",
          status === "past" && "bg-current opacity-40",
        )}
      />
      {statusLabel[status]}
    </span>
  );
}

type ExhibitionCardProps = {
  exhibition: Exhibition;
  aspect?: "portrait" | "landscape" | "square";
  sizes?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
};

/** Image-led exhibition teaser used in grids and listings. */
export function ExhibitionCard({
  exhibition,
  aspect = "portrait",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  headingLevel: H = "h3",
  className,
}: ExhibitionCardProps) {
  return (
    <article className={cn("group relative", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-stone",
          aspect === "portrait" && "aspect-4/5",
          aspect === "landscape" && "aspect-3/2",
          aspect === "square" && "aspect-square",
        )}
      >
        <Image
          src={exhibition.image.src}
          alt={exhibition.image.alt}
          fill
          sizes={sizes}
          className={cn(
            "object-cover transition-transform duration-[1.6s] ease-museum group-hover:scale-[1.04]",
            exhibition.status === "past" && "grayscale-35",
          )}
          style={{ objectPosition: exhibition.image.position }}
        />
        <StatusBadge
          status={exhibition.status}
          className="absolute left-4 top-4 bg-ivory/90 px-3 py-2 text-charcoal backdrop-blur-sm"
        />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 eyebrow text-charcoal/55">
        <span>{exhibition.category}</span>
        <span className="text-right normal-case tracking-normal text-[0.8125rem]">
          {formatDateRange(exhibition.startDate, exhibition.endDate)}
        </span>
      </div>
      <H className="mt-3 text-3xl leading-[1.05] md:text-[2.15rem]">
        <Link href={`/exhibitions/${exhibition.slug}`} className="after:absolute after:inset-0">
          <span className="link-draw">{exhibition.title}</span>
        </Link>
      </H>
      <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-charcoal/65">
        {exhibition.excerpt}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 eyebrow text-charcoal">
        View exhibition
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </span>
    </article>
  );
}
