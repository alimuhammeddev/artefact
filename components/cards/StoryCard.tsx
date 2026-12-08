import Image from "next/image";
import Link from "next/link";
import type { StorySummary } from "@/lib/content";
import { cn, formatDate } from "@/lib/utils";

export function StoryMeta({ story, className }: { story: StorySummary; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 eyebrow text-charcoal/55", className)}>
      <span className="text-umber">{story.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={story.date}>{formatDate(story.date, "short")}</time>
      <span aria-hidden>·</span>
      <span>{story.readingTime} min read</span>
    </p>
  );
}

type StoryCardProps = {
  story: StorySummary;
  variant?: "default" | "compact";
  sizes?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
};

export function StoryCard({
  story,
  variant = "default",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  headingLevel: H = "h3",
  className,
}: StoryCardProps) {
  if (variant === "compact") {
    return (
      <article className={cn("group relative grid grid-cols-[1fr_7.5rem] gap-5 sm:grid-cols-[1fr_9rem]", className)}>
        <div>
          <StoryMeta story={story} />
          <H className="mt-3 text-2xl leading-[1.1] md:text-[1.7rem]">
            <Link href={`/stories/${story.slug}`} className="after:absolute after:inset-0">
              <span className="link-draw">{story.title}</span>
            </Link>
          </H>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal/60">{story.excerpt}</p>
        </div>
        <div className="relative aspect-square overflow-hidden bg-stone">
          <Image
            src={story.cover.src}
            alt={story.cover.alt}
            fill
            sizes="10rem"
            className="object-cover transition-transform duration-[1.4s] ease-museum group-hover:scale-105"
            style={{ objectPosition: story.cover.position }}
          />
        </div>
      </article>
    );
  }

  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-3/2 overflow-hidden bg-stone">
        <Image
          src={story.cover.src}
          alt={story.cover.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.6s] ease-museum group-hover:scale-[1.04]"
          style={{ objectPosition: story.cover.position }}
        />
      </div>
      <StoryMeta story={story} className="mt-5" />
      <H className="mt-3 text-[1.75rem] leading-[1.08] md:text-3xl">
        <Link href={`/stories/${story.slug}`} className="after:absolute after:inset-0">
          <span className="link-draw">{story.title}</span>
        </Link>
      </H>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-charcoal/65">{story.excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-2 eyebrow">
        Read article
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </span>
    </article>
  );
}
