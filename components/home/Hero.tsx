"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { buttonClass } from "@/components/ui/Links";
import { unsplash } from "@/lib/content/media";

const ease = [0.22, 1, 0.36, 1] as const;

const lines = [
  { text: "History Is Not", italic: false },
  { text: "Behind Us.", italic: false },
  { text: "It Lives", italic: true },
  { text: "Within Us.", italic: true },
];

export function Hero({ featured }: { featured: { title: string; slug: string } }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-160 h-svh flex-col overflow-hidden bg-ink text-ivory"
    >
      <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { y: imageY }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          <Image
            src={unsplash("1601887389937-0b02c26b602c")}
            alt="Marble head of Michelangelo's David, lit from the side against a dark wall"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover object-[50%_28%] md:object-[50%_30%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 to-ink/40" />
        <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/10 to-transparent" />
      </motion.div>

      <motion.div
        className="container-x relative flex flex-1 flex-col justify-end pb-24 pt-32 md:pb-28"
        style={reduce ? undefined : { y: contentY, opacity: fade }}
      >
        <motion.p
          className="mb-8 flex items-center gap-4 eyebrow text-ivory/70"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <span aria-hidden className="h-px w-10 bg-ivory/40" />
          Museum of Art, History &amp; Human Heritage
        </motion.p>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 id="hero-title" className="text-display lg:col-span-8">
            {lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={line.italic ? "block font-light italic text-stone" : "block"}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.3, delay: 0.35 + i * 0.12, ease }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="lg:col-span-4 lg:pb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.95, ease }}
          >
            <p className="max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
              Discover the objects, ideas, and stories that have shaped our world. Explore human
              creativity and cultural heritage through a different perspective.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/collections" className={buttonClass("light")}>
                Explore the Collection
              </Link>
              <Link href="/exhibitions" className={buttonClass("ghostLight")}>
                Current Exhibitions
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="container-x relative flex items-end justify-between gap-6 pb-8 text-xs text-ivory/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <a href="#introduction" className="group flex items-center gap-4 eyebrow text-ivory/70 hover:text-ivory">
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
            <span className="absolute inset-0 animate-scroll-cue bg-ivory" />
          </span>
          Scroll to explore
        </a>
        <p className="hidden max-w-xs text-right leading-relaxed sm:block">
          Now on view —{" "}
          <Link href={`/exhibitions/${featured.slug}`} className="link-draw text-ivory/85">
            {featured.title}
          </Link>
          <span className="mt-1 block text-ivory/40">
            Image: Michelangelo, David (detail), Florence
          </span>
        </p>
      </motion.div>
    </section>
  );
}
