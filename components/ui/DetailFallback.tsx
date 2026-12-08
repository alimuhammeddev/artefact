import { cn } from "@/lib/utils";

/**
 * Placeholder shown while a detail page's URL-specific content streams in.
 * It mirrors the first screen of the real page (a dark image hero, or a light
 * editorial header) so the layout does not jump when the content arrives.
 */
export function DetailFallback({ variant }: { variant: "hero-tall" | "hero-medium" | "plain" }) {
  if (variant === "plain") {
    return (
      <div aria-busy="true" aria-label="Loading" className="container-x pt-32 pb-24 md:pt-36">
        <div className="h-3 w-48 animate-pulse bg-charcoal/10" />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="aspect-4/5 animate-pulse bg-plate lg:col-span-7" />
          <div className="space-y-5 lg:col-span-5">
            <div className="h-3 w-24 animate-pulse bg-charcoal/10" />
            <div className="h-14 w-4/5 animate-pulse bg-charcoal/10" />
            <div className="h-14 w-3/5 animate-pulse bg-charcoal/10" />
            <div className="h-4 w-full animate-pulse bg-charcoal/5" />
            <div className="h-4 w-11/12 animate-pulse bg-charcoal/5" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      className={cn(
        "relative flex items-end bg-ink",
        variant === "hero-tall" ? "min-h-155 h-[92svh]" : "min-h-130 h-[72svh]",
      )}
    >
      <div className="container-x w-full space-y-5 pb-16 md:pb-20">
        <div className="h-3 w-40 animate-pulse bg-ivory/10" />
        <div className="h-16 w-3/4 max-w-3xl animate-pulse bg-ivory/10 md:h-24" />
        <div className="h-5 w-1/2 max-w-xl animate-pulse bg-ivory/5" />
      </div>
    </div>
  );
}
