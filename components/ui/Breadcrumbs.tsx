import Link from "next/link";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  tone = "dark",
  className,
}: {
  items: Crumb[];
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-3 gap-y-1 eyebrow",
          tone === "dark" ? "text-charcoal/50" : "text-ivory/60",
        )}
      >
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href ? (
              <Link
                href={c.href}
                className={cn("link-draw", tone === "dark" ? "hover:text-charcoal" : "hover:text-ivory")}
              >
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-charcoal" : "text-ivory"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
