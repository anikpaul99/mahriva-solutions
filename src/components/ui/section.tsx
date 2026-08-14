import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionVariant = "light" | "dark" | "muted";

interface SectionProps {
  children: ReactNode;
  id?: string;
  variant?: SectionVariant;
  className?: string;
  ariaLabelledBy?: string;
}

const variantStyles: Record<SectionVariant, string> = {
  light: "bg-white text-ink-950",
  dark: "bg-ink-900 text-white",
  muted: "bg-slate-100 text-ink-950",
};

export function Section({
  children,
  id,
  variant = "light",
  className,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "py-14 md:py-20 lg:py-[128px]",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </section>
  );
}
