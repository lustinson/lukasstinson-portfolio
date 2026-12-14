import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";

export const textLinkClass =
  "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground focus-visible:text-foreground";

export const textLinkStrongClass = `${textLinkClass} text-accent hover:text-accent-dark focus-visible:text-accent-dark`;

export const iconLinkClass =
  "size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-px";

export const sectionShellClass =
  "mx-auto w-[calc(100%_-_2.5rem)] max-w-[77.5rem] sm:w-[calc(100%_-_4rem)]";

export const sectionKickerClass =
  "mb-4 text-sm font-semibold text-accent";

export const projectPreviewBackgroundClass = "bg-surface-cobalt-soft";

interface SectionShellProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}

export function SectionShell({
  children,
  className = "",
  ...props
}: SectionShellProps) {
  return (
    <div
      className={`${sectionShellClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <span
      className={`grid size-10 place-items-center rounded-xl border border-foreground bg-foreground text-xs font-bold tracking-tight text-background ${className}`.trim()}
      aria-hidden="true"
    >
      LS
    </span>
  );
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof SmoothScrollLink> & {
  variant?: "primary" | "secondary" | "lime";
  size?: "default" | "small";
};

export function ButtonLink({
  children,
  className = "",
  variant = "primary",
  size = "default",
  ...props
}: ButtonLinkProps) {
  const variantClass = {
    primary:
      "border-accent bg-accent text-white hover:border-accent-dark hover:bg-accent-dark",
    secondary:
      "border-foreground/20 bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
    lime:
      "border-accent-lime bg-accent-lime text-foreground hover:border-accent-lime/80 hover:bg-accent-lime/80",
  }[variant];

  const sizeClass =
    size === "small"
      ? "min-h-11 rounded-xl px-4.5 text-sm"
      : "min-h-13 rounded-xl px-6 text-sm sm:text-base";

  return (
    <SmoothScrollLink
      className={`group inline-flex items-center justify-center gap-3.5 border font-semibold transition duration-200 hover:-translate-y-0.5 ${variantClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </SmoothScrollLink>
  );
}
