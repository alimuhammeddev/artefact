import { cn } from "@/lib/utils";

/** The Artefact mark: a museum niche (arch) enclosing a single point of light. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" fill="none" aria-hidden className={cn("h-7 w-auto", className)}>
      <path
        d="M2 31V12C2 6.477 6.477 2 12 2s10 4.477 10 10v19"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path d="M6 31V13a6 6 0 0 1 12 0v18" stroke="currentColor" strokeWidth="0.75" opacity=".55" />
      <circle cx="12" cy="13" r="1.6" fill="currentColor" />
      <path d="M0 31h24" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function Wordmark({ className, showMark = true }: { className?: string; showMark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {showMark && <Mark />}
      <span className="font-serif text-[1.35rem] font-medium uppercase leading-none tracking-[0.32em]">
        Artefact
      </span>
    </span>
  );
}
