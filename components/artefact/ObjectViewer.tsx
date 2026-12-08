"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { ImageAsset } from "@/lib/content/types";

const noop = () => () => {};

/**
 * Object photography presented as a catalogue plate, with a full-screen
 * viewer for close looking.
 */
export function ObjectViewer({ image, caption }: { image: ImageAsset; caption: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // True only in the browser, so the portal target (document.body) exists.
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  // Close the viewer if this page is hidden by Activity during navigation.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <figure>
      <div className="group relative aspect-4/5 bg-plate">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          fetchPriority="high"
          quality={85}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-contain p-[7%]"
        />
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          className="absolute bottom-4 right-4 inline-flex h-11 items-center gap-2 bg-ivory/90 px-4 eyebrow text-charcoal backdrop-blur-sm transition-colors hover:bg-charcoal hover:text-ivory"
        >
          <Maximize2 className="size-3.5" strokeWidth={1.5} aria-hidden />
          Enlarge
        </button>
      </div>
      <figcaption className="mt-3 text-xs text-charcoal/50">{caption}</figcaption>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Enlarged image: ${image.alt}`}
                className="fixed inset-0 z-90 flex items-center justify-center bg-ink/95 p-4 md:p-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  className="relative h-full w-full"
                  initial={{ scale: 0.96 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={image.src} alt={image.alt} fill quality={85} sizes="100vw" className="object-contain" />
                </motion.div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close enlarged image"
                  className="absolute right-4 top-4 flex size-12 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </figure>
  );
}
