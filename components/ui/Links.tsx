import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type LinkProps = ComponentProps<typeof Link>;

/** Text link with an arrow that slides on hover. */
export function ArrowLink({
  children,
  className,
  external,
  ...props
}: LinkProps & { children: ReactNode; external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      {...props}
      className={cn("group inline-flex items-center gap-3 eyebrow", className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="link-draw pb-1">{children}</span>
      <Icon
        aria-hidden
        className="size-3.5 transition-transform duration-500 ease-museum group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </Link>
  );
}

const variants = {
  solid:
    "bg-charcoal text-ivory hover:bg-ink border border-charcoal",
  outline:
    "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  light:
    "bg-ivory text-charcoal hover:bg-white border border-ivory",
  ghostLight:
    "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "solid", className?: string) =>
  cn(
    "group relative inline-flex h-12 items-center justify-center gap-3 overflow-hidden whitespace-nowrap px-7 eyebrow transition-colors duration-500 ease-museum",
    variants[variant],
    className,
  );

/** Primary call-to-action styled as a rectangular, editorial button. */
export function ButtonLink({
  children,
  variant = "solid",
  className,
  ...props
}: LinkProps & { children: ReactNode; variant?: ButtonVariant }) {
  return (
    <Link {...props} className={buttonClass(variant, className)}>
      <span>{children}</span>
      <ArrowRight
        aria-hidden
        className="size-3.5 transition-transform duration-500 ease-museum group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </Link>
  );
}
