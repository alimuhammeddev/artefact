import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/lib/content/types";
import { cn, pad } from "@/lib/utils";

/** Image-led collection tile; the summary slides up on hover/focus. */
export function CollectionTile({
  collection,
  count,
  index,
  className,
  size = "feature",
  headingLevel: H = "h2",
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  collection: Collection;
  count: number;
  index: number;
  className?: string;
  size?: "feature" | "card";
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className={cn(
        "group relative block overflow-hidden bg-charcoal text-ivory",
        size === "feature" ? "aspect-4/3 md:aspect-auto md:h-120 xl:h-136" : "aspect-4/5",
        className,
      )}
    >
      <Image
        src={collection.image.src}
        alt={collection.image.alt}
        fill
        sizes={sizes}
        className="object-cover opacity-90 transition-[transform,opacity] duration-[1.6s] ease-museum group-hover:scale-[1.05] group-hover:opacity-100"
        style={{ objectPosition: collection.image.position }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 flex justify-between p-6 eyebrow text-ivory/70 md:p-8">
        <span className="tabular-nums">{pad(index + 1)}</span>
        <span>{count} objects</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className="eyebrow text-ivory/60">{collection.kicker}</p>
        <H className="mt-3 text-4xl leading-none md:text-5xl">{collection.title}</H>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-museum group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <p className="overflow-hidden text-sm leading-relaxed text-ivory/80">
            <span className="block max-w-md pt-4">{collection.summary}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
