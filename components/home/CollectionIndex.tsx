"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Collection } from "@/lib/content/types";
import { cn, pad } from "@/lib/utils";

type Item = Collection & { count: number };

/**
 * An editorial index of collections. On wide screens, hovering or focusing a
 * row swaps the large preview image; on small screens each row carries its
 * own thumbnail.
 */
export function CollectionIndex({ collections }: { collections: Item[] }) {
  const [active, setActive] = useState(0);
  const current = collections[active];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <ol className="border-t border-charcoal/15 lg:col-span-7">
        {collections.map((c, i) => (
          <li key={c.slug} className="border-b border-charcoal/15">
            <Link
              href={`/collections/${c.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[3rem_1fr_auto] md:py-8"
            >
              <span
                className={cn(
                  "eyebrow tabular-nums transition-colors duration-500",
                  active === i ? "text-umber" : "text-charcoal/40",
                )}
              >
                {pad(i + 1)}
              </span>
              <span className="min-w-0">
                <span
                  className={cn(
                    "block font-serif text-[2rem] leading-none transition-all duration-700 ease-museum sm:text-5xl lg:text-[3.4rem]",
                    active === i ? "translate-x-2 italic text-charcoal" : "text-charcoal/75",
                  )}
                >
                  {c.title}
                </span>
                <span className="mt-3 block eyebrow text-charcoal/45">{c.kicker}</span>
              </span>
              <span className="flex items-center gap-4">
                <span className="relative block size-16 overflow-hidden bg-stone sm:size-20 lg:hidden">
                  <Image
                    src={c.image.src}
                    alt=""
                    fill
                    sizes="5rem"
                    className="object-cover"
                    style={{ objectPosition: c.image.position }}
                  />
                </span>
                <span className="hidden text-right lg:block">
                  <span className="block font-serif text-2xl tabular-nums">{c.count}</span>
                  <span className="eyebrow text-charcoal/45">Objects</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-4/5 overflow-hidden bg-charcoal">
            {/* All previews are mounted and stacked so they download together
                when the panel nears the viewport; hovering only cross-fades. */}
            {collections.map((c, i) => (
              <motion.div
                key={c.slug}
                aria-hidden={i !== active}
                className="absolute inset-0"
                initial={false}
                animate={i === active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={c.image.src}
                  alt={i === active ? c.image.alt : ""}
                  fill
                  sizes="40vw"
                  className="object-cover"
                  style={{ objectPosition: c.image.position }}
                />
              </motion.div>
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent p-8 pt-24 text-ivory">
              <p className="eyebrow text-ivory/60">{current.span}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/85">{current.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
