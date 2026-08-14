import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-slate-200/80 bg-white p-6 md:p-8 shadow-xs",
        hover &&
          "transition-all duration-200 ease-out hover:-translate-y-1 hover:border-brand-navy/15 hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
