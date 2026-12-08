"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Artefact } from "@/lib/content/types";
import { pad } from "@/lib/utils";

type Item = Pick<
  Artefact,
  | "slug"
  | "title"
  | "date"
  | "origin"
  | "material"
  | "summary"
  | "image"
  | "catalogueNumber"
  | "culture"
  | "maker"
>;

/** A horizontally scrolling rail of catalogue plates with keyboard-friendly controls. */
export function FeaturedArtefacts({ artefacts }: { artefacts: Item[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 32 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={rail}
        onScroll={update}
        aria-label="Featured artefacts"
        className="no-scrollbar rail-pad flex snap-x snap-mandatory gap-8 overflow-x-auto pb-4"
      >
        {artefacts.map((a, i) => (
          <li
            key={a.slug}
            className="group relative w-[82vw] shrink-0 snap-start sm:w-96 lg:w-104"
          >
            <div className="relative aspect-4/5 overflow-hidden bg-[#2a2926]">
              <Image
                src={a.image.src}
                alt={a.image.alt}
                fill
                sizes="(min-width: 640px) 26rem, 82vw"
                className="object-contain p-[10%] transition-transform duration-[1.4s] ease-museum group-hover:scale-[1.05]"
              />
              <span className="absolute left-4 top-4 font-serif text-5xl font-light text-ivory/15 tabular-nums">
                {pad(i + 1)}
              </span>
              <span className="absolute right-4 top-5 eyebrow text-[0.6rem] text-ivory/40">
                {a.catalogueNumber}
              </span>
            </div>
            <div className="mt-6 border-t border-ivory/15 pt-5">
              <h3 className="text-[1.75rem] leading-tight">
                <Link href={`/artefacts/${a.slug}`} className="after:absolute after:inset-0">
                  <span className="link-draw">{a.title}</span>
                </Link>
              </h3>
              <dl className="mt-4 grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-1.5 text-sm">
                <dt className="eyebrow pt-0.5 text-ivory/40">Period</dt>
                <dd className="text-ivory/80">{a.date}</dd>
                <dt className="eyebrow pt-0.5 text-ivory/40">Origin</dt>
                <dd className="text-ivory/80">{a.origin}</dd>
                <dt className="eyebrow pt-0.5 text-ivory/40">Material</dt>
                <dd className="text-ivory/80">{a.material}</dd>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-ivory/60">{a.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 eyebrow text-ivory">
                View artefact
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="container-x mt-10 flex items-center gap-8">
        <div className="relative h-px flex-1 bg-ivory/15" aria-hidden>
          <div
            className="absolute inset-y-0 left-0 bg-ivory transition-[width] duration-300"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            disabled={edges.start}
            aria-label="Previous artefacts"
            className="flex size-12 items-center justify-center border border-ivory/25 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            disabled={edges.end}
            aria-label="Next artefacts"
            className="flex size-12 items-center justify-center border border-ivory/25 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
