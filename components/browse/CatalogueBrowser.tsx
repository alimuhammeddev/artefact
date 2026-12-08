"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { ArtefactCard } from "@/components/cards/ArtefactCard";
import { EmptyState, SearchField, SelectField } from "@/components/ui/Filters";
import type { Artefact, ObjectType, Period, Region } from "@/lib/content/types";
import { cn, matchesQuery } from "@/lib/utils";

export type CatalogueItem = Pick<
  Artefact,
  | "slug"
  | "title"
  | "date"
  | "origin"
  | "image"
  | "catalogueNumber"
  | "maker"
  | "objectType"
  | "period"
  | "region"
  | "collection"
  | "culture"
  | "material"
>;

type Filters = {
  q: string;
  collection: string;
  period: string;
  region: string;
  type: string;
};

const EMPTY: Filters = { q: "", collection: "", period: "", region: "", type: "" };

type Props = {
  artefacts: CatalogueItem[];
  collections: { slug: string; title: string }[];
  periods: Period[];
  regions: Region[];
  types: ObjectType[];
};

export function CatalogueBrowser({ initial, ...props }: Props & { initial?: Partial<Filters> }) {
  const { artefacts, collections, periods, regions, types } = props;
  const id = useId();
  const [filters, setFilters] = useState<Filters>({ ...EMPTY, ...initial });
  const query = useDeferredValue(filters.q);
  const set = (key: keyof Filters) => (value: string) => setFilters((f) => ({ ...f, [key]: value }));

  const results = useMemo(
    () =>
      artefacts.filter(
        (a) =>
          (!filters.collection || a.collection === filters.collection) &&
          (!filters.period || a.period === filters.period) &&
          (!filters.region || a.region === filters.region) &&
          (!filters.type || a.objectType === filters.type) &&
          matchesQuery(query, [a.title, a.maker, a.origin, a.culture, a.material, a.objectType, a.date]),
      ),
    [artefacts, filters.collection, filters.period, filters.region, filters.type, query],
  );

  const activeCount = Object.entries(filters).filter(([k, v]) => k !== "q" && v).length;

  return (
    <div>
      <SearchField
        id={`${id}-q`}
        label="Search the catalogue"
        value={filters.q}
        onChange={set("q")}
        placeholder="Search by object, maker, place or material"
      />

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <SelectField id={`${id}-collection`} label="Collection" value={filters.collection} onChange={set("collection")}>
          <option value="">All collections</option>
          {collections.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </SelectField>
        <SelectField id={`${id}-period`} label="Historical period" value={filters.period} onChange={set("period")}>
          <option value="">All periods</option>
          {periods.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </SelectField>
        <SelectField id={`${id}-region`} label="Origin" value={filters.region} onChange={set("region")}>
          <option value="">All regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </SelectField>
        <SelectField id={`${id}-type`} label="Object type" value={filters.type} onChange={set("type")}>
          <option value="">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </SelectField>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/15 pb-5">
        <p className="eyebrow text-charcoal/55" aria-live="polite">
          Showing {results.length} of {artefacts.length} objects
        </p>
        <button
          type="button"
          onClick={() => setFilters(EMPTY)}
          disabled={!activeCount && !filters.q}
          className={cn(
            "eyebrow link-draw pb-1 transition-opacity",
            !activeCount && !filters.q && "pointer-events-none opacity-30",
          )}
        >
          Reset filters{activeCount ? ` (${activeCount})` : ""}
        </button>
      </div>

      <div className="mt-12">
        {results.length === 0 ? (
          <EmptyState onReset={() => setFilters(EMPTY)}>No objects match these filters.</EmptyState>
        ) : (
          <motion.ul layout className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((a) => (
                <motion.li
                  key={a.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ArtefactCard artefact={a} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </div>
  );
}

/**
 * Reads starting filters from the URL (e.g. /collections?region=Africa) so
 * other pages can deep-link into the catalogue. Render inside <Suspense>.
 */
export function CatalogueBrowserFromURL(props: Props) {
  const params = useSearchParams();
  const pick = (key: string, allowed: readonly string[]) => {
    const v = params.get(key) ?? "";
    return allowed.includes(v) ? v : "";
  };
  const initial: Partial<Filters> = {
    q: params.get("q") ?? "",
    collection: pick("collection", props.collections.map((c) => c.slug)),
    period: pick("period", props.periods),
    region: pick("region", props.regions),
    type: pick("type", props.types),
  };
  // Re-mount when navigation changes the query so a preserved (Activity) page picks up new filters.
  return <CatalogueBrowser key={params.toString()} {...props} initial={initial} />;
}
