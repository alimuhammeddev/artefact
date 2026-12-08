import { ChevronDown, Search, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Large underlined search field. */
export function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/2 size-5 -translate-y-1/2 text-charcoal/45"
        strokeWidth={1.5}
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full border-b border-charcoal/25 bg-transparent py-4 pl-9 pr-10 font-serif text-2xl placeholder:text-charcoal/35 focus:border-charcoal focus:outline-none md:text-3xl [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-0 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center text-charcoal/55 hover:text-charcoal"
        >
          <X className="size-4" strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}

/** Horizontally scrollable group of toggle chips (single select). */
export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  counts,
}: {
  label: string;
  options: readonly T[];
  value: T | "All";
  onChange: (value: T | "All") => void;
  counts?: Partial<Record<T | "All", number>>;
}) {
  const all = ["All", ...options] as const;
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
      {all.map((opt) => {
        const active = value === opt;
        const count = counts?.[opt as T | "All"];
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt as T | "All")}
            className={cn(
              "inline-flex h-10 shrink-0 items-center gap-2 border px-4 text-[0.8125rem] transition-colors duration-300",
              active
                ? "border-charcoal bg-charcoal text-ivory"
                : "border-charcoal/20 text-charcoal/75 hover:border-charcoal/60 hover:text-charcoal",
            )}
          >
            {opt}
            {count !== undefined && (
              <span className={cn("tabular-nums text-xs", active ? "text-ivory/60" : "text-charcoal/40")}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Native select styled to match the editorial filter bar. */
export function SelectField({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-charcoal/50">
        {label}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-full appearance-none border border-charcoal/20 bg-ivory pl-4 pr-10 text-[0.9375rem] transition-colors hover:border-charcoal/50 focus:border-charcoal focus:outline-none"
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-charcoal/50"
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}

export function EmptyState({ onReset, children }: { onReset: () => void; children: ReactNode }) {
  return (
    <div className="border border-dashed border-charcoal/25 px-6 py-20 text-center">
      <p className="font-serif text-3xl">{children}</p>
      <p className="mt-3 text-charcoal/60">Try a different search term or clear the filters.</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex h-11 items-center border border-charcoal px-6 eyebrow transition-colors hover:bg-charcoal hover:text-ivory"
      >
        Clear all filters
      </button>
    </div>
  );
}
