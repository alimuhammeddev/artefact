"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useLayoutEffect, useState } from "react";
import { mainNav, openingHours } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import { Wordmark } from "./Wordmark";

/** Routes whose first screen is a dark, full-bleed image hero. */
function hasImageHero(pathname: string) {
  return (
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/visit" ||
    pathname === "/discover" ||
    /^\/exhibitions\/[^/]+$/.test(pathname) ||
    /^\/collections\/[^/]+$/.test(pathname)
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The bar stays fixed and visible; scrolling only switches it from the
    // transparent over-hero style to the solid one.
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu if the header is ever hidden by Activity.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overHero = hasImageHero(pathname) && !scrolled && !open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-80 focus:bg-ivory focus:px-4 focus:py-3 focus:text-charcoal eyebrow"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-700 ease-museum",
          overHero
            ? "border-b border-transparent text-ivory"
            : open
              ? "border-b border-transparent text-ivory"
              : "border-b border-charcoal/10 bg-ivory/90 text-charcoal backdrop-blur-md",
        )}
      >
        <div className="container-x flex h-18 items-center justify-between gap-6 md:h-20">
          <Link href="/" aria-label="Artefact — home" onNavigate={close} className="relative z-10">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "eyebrow link-draw pb-1 transition-opacity duration-300",
                      isActive(item.href) ? "bg-size-[100%_1px]" : "opacity-80 hover:opacity-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/visit"
              className={cn(
                "hidden h-11 items-center px-6 eyebrow transition-colors duration-500 sm:inline-flex",
                overHero || open
                  ? "bg-ivory text-charcoal hover:bg-white"
                  : "bg-charcoal text-ivory hover:bg-umber",
              )}
            >
              Plan Your Visit
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 -mr-2 flex size-11 flex-col items-center justify-center gap-1.75 lg:hidden"
            >
              <span
                className={cn(
                  "h-px w-6 bg-current transition-transform duration-500 ease-museum",
                  open && "translate-y-1 rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-px w-6 bg-current transition-transform duration-500 ease-museum",
                  open && "-translate-y-1 -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-charcoal text-ivory lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <nav aria-label="Mobile" className="container-x flex-1 pt-28">
              <ul className="space-y-1">
                {[...mainNav, { label: "Plan Your Visit", href: "/visit" }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      href={item.href}
                      onNavigate={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className="font-serif text-[2.6rem] leading-none sm:text-6xl">
                        {item.label}
                      </span>
                      <span className="eyebrow text-ivory/40 tabular-nums">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x grid grid-cols-2 gap-6 py-10 text-sm text-ivory/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div>
                <p className="eyebrow mb-3 text-ivory/40">Opening hours</p>
                {openingHours.slice(0, 3).map((h) => (
                  <p key={h.days}>
                    {h.days}: {h.hours}
                  </p>
                ))}
              </div>
              <div>
                <p className="eyebrow mb-3 text-ivory/40">Admission</p>
                <p>Free to the collection. Exhibitions ticketed.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
