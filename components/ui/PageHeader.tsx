import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Typographic page header for index pages (ivory background). */
export function PageHeader({
  eyebrow,
  title,
  intro,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="container-x pt-36 pb-16 md:pt-48 md:pb-24">
      <Reveal>
        <p className="mb-8 flex items-center gap-4 eyebrow text-charcoal/55">
          <span aria-hidden className="h-px w-10 bg-charcoal/20" />
          {eyebrow}
        </p>
        <h1 className="text-display max-w-6xl">{title}</h1>
      </Reveal>
      {(intro || aside) && (
        <Reveal delay={0.12} className="mt-12 grid gap-8 border-t border-charcoal/15 pt-8 md:grid-cols-12">
          {intro && (
            <p className="max-w-2xl font-serif text-2xl leading-snug text-charcoal/80 md:col-span-7 md:text-[1.75rem]">
              {intro}
            </p>
          )}
          {aside && <div className="md:col-span-4 md:col-start-9">{aside}</div>}
        </Reveal>
      )}
    </header>
  );
}

/** Full-bleed photographic hero for detail and feature pages. */
export function ImageHero({
  image,
  children,
  className,
  height = "tall",
}: {
  image: ImageAsset;
  children: ReactNode;
  className?: string;
  height?: "tall" | "medium";
}) {
  return (
    <section
      className={cn(
        "grain relative isolate flex flex-col justify-end overflow-hidden bg-ink text-ivory",
        height === "tall" ? "min-h-155 h-[92svh]" : "min-h-130 h-[72svh]",
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={85}
        className="-z-10 animate-page-in object-cover"
        style={{ objectPosition: image.position }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-ink/45" />
      <div className="container-x pb-14 pt-32 md:pb-20">{children}</div>
    </section>
  );
}
