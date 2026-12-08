"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { StoryCard } from "@/components/cards/StoryCard";
import { ChipGroup, EmptyState, SearchField } from "@/components/ui/Filters";
import type { StorySummary } from "@/lib/content";
import type { StoryCategory } from "@/lib/content/types";
import { matchesQuery } from "@/lib/utils";

export function StoriesBrowser({
  stories,
  authors,
}: {
  stories: StorySummary[];
  authors: Record<string, string>;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<StoryCategory | "All">("All");
  const deferred = useDeferredValue(query);

  const categories = useMemo(
    () => [...new Set(stories.map((s) => s.category))].sort() as StoryCategory[],
    [stories],
  );
  const counts = useMemo(() => {
    const c: Partial<Record<StoryCategory | "All", number>> = { All: stories.length };
    for (const s of stories) c[s.category] = (c[s.category] ?? 0) + 1;
    return c;
  }, [stories]);

  const results = stories.filter(
    (s) =>
      (category === "All" || s.category === category) &&
      matchesQuery(deferred, [s.title, s.excerpt, s.standfirst, s.category, authors[s.author]]),
  );

  const reset = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <SearchField
            id={`${id}-q`}
            label="Search stories"
            value={query}
            onChange={setQuery}
            placeholder="Search the journal"
          />
        </div>
        <div className="lg:col-span-7 lg:pl-8">
          <ChipGroup
            label="Filter by category"
            options={categories}
            value={category}
            onChange={setCategory}
            counts={counts}
          />
        </div>
      </div>

      <p className="mt-10 eyebrow text-charcoal/50" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
      </p>

      <div className="mt-8">
        {results.length === 0 ? (
          <EmptyState onReset={reset}>No stories match your search.</EmptyState>
        ) : (
          <motion.ul layout className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((s) => (
                <motion.li
                  key={s.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <StoryCard story={s} />
                  <p className="mt-4 text-sm text-charcoal/50">By {authors[s.author]}</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </div>
  );
}
