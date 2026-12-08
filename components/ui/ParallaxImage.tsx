"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ImageAsset } from "@/lib/content/types";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  image: ImageAsset;
  sizes: string;
  className?: string;
  /** Percentage of travel; the image is over-scaled to hide the edges. */
  strength?: number;
  preload?: boolean;
};

/** A cropped image that drifts gently against the scroll direction. */
export function ParallaxImage({ image, sizes, className, strength = 8, preload }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y, scale: 1 + (strength * 2.4) / 100 }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      </motion.div>
    </div>
  );
}
