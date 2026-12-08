"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { ExhibitionCard } from "@/components/cards/ExhibitionCard";
import { ChipGroup, EmptyState, SearchField } from "@/components/ui/Filters";
import type { Exhibition, ExhibitionCategory, ExhibitionStatus } from "@/lib/content/types";
import { matchesQuery } from "@/lib/utils";

const STATUSES: { value: ExhibitionStatus; label: string; blurb: string }[] = [
  { value: "current", label: "Current", blurb: "On view now" },
  { value: "upcoming", label: "Upcoming", blurb: "Opening soon — Members book first" },
  { value: "past", label: "Past", blurb: "From the archive" },
];

type StatusFilter = "All" | "Current" | "Upcoming" | "Past";

export function ExhibitionsBrowser({ exhibitions }: { exhibitions: Exhibition[] }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ExhibitionCategory | "All">("All");
  const [status, setStatus] = useState<StatusFilter>("All");
  const deferredQuery = useDeferredValue(query);

  const categories = useMemo(
    () => [...new Set(exhibitions.map((e) => e.category))].sort() as ExhibitionCategory[],
    [exhibitions],
  );

  const filtered = useMemo(
    () =>
      exhibitions.filter(
        (e) =>
          (category === "All" || e.category === category) &&
          (status === "All" || e.status === status.toLowerCase()) &&
          matchesQuery(deferredQuery, [e.title, e.subtitle, e.excerpt, e.category, e.curatorial.curator]),
      ),
    [exhibitions, category, status, deferredQuery],
  );

  const reset = () => {
    setQuery("");
    setCategory("All");
    setStatus("All");
  };

  const statusCounts = {
    All: exhibitions.length,
    Current: exhibitions.filter((e) => e.status === "current").length,
    Upcoming: exhibitions.filter((e) => e.status === "upcoming").length,
    Past: exhibitions.filter((e) => e.status === "past").length,
  };

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <SearchField
            id={`${id}-search`}
            label="Search exhibitions"
            value={query}
            onChange={setQuery}
            placeholder="Search exhibitions"
          />
        </div>
        <div className="space-y-4 lg:col-span-7 lg:pl-8">
          <ChipGroup
            label="Filter by status"
            options={["Current", "Upcoming", "Past"] as const}
            value={status}
            onChange={setStatus}
            counts={statusCounts}
          />
          <ChipGroup label="Filter by category" options={categories} value={category} onChange={setCategory} />
        </div>
      </div>

      <p className="mt-10 eyebrow text-charcoal/50" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "exhibition" : "exhibitions"}
        {deferredQuery && <> matching “{deferredQuery}”</>}
      </p>

      <div className="mt-6">
        {filtered.length === 0 ? (
          <EmptyState onReset={reset}>No exhibitions match your search.</EmptyState>
        ) : (
          STATUSES.map((s) => {
            const items = filtered.filter((e) => e.status === s.value);
            if (!items.length) return null;
            return (
              <section key={s.value} aria-labelledby={`${id}-${s.value}`} className="border-t border-charcoal/15 pt-10 pb-20">
                <div className="mb-10 flex items-baseline justify-between gap-6">
                  <h2 id={`${id}-${s.value}`} className="text-4xl md:text-5xl">
                    {s.label}
                    <span className="ml-3 align-top font-sans text-sm tabular-nums text-charcoal/40">
                      {items.length}
                    </span>
                  </h2>
                  <p className="eyebrow text-charcoal/45">{s.blurb}</p>
                </div>
                <motion.ul layout className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {items.map((e) => (
                      <motion.li
                        key={e.slug}
                        layout
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <ExhibitionCard exhibition={e} aspect={s.value === "past" ? "landscape" : "portrait"} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
