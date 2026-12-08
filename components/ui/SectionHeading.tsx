import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

/**
 * Editorial section header: numbered eyebrow and rule, a large serif title,
 * and an optional intro or link aligned to the right on wide screens.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  aside,
  tone = "dark",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const muted = tone === "dark" ? "text-charcoal/60" : "text-ivory/60";
  const rule = tone === "dark" ? "bg-charcoal/15" : "bg-ivory/20";
  return (
    <header className={cn("grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-7">
        <Reveal>
          <div className={cn("mb-6 flex items-center gap-4 eyebrow", muted)}>
            {index && <span className="tabular-nums">{index}</span>}
            <span aria-hidden className={cn("h-px w-10", rule)} />
            <span>{eyebrow}</span>
          </div>
          <Tag className="text-headline">{title}</Tag>
        </Reveal>
      </div>
      {(intro || aside) && (
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
          {intro && <p className={cn("text-base leading-relaxed", muted)}>{intro}</p>}
          {aside && <div className={intro ? "mt-6" : undefined}>{aside}</div>}
        </Reveal>
      )}
    </header>
  );
}
