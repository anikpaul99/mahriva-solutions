import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  active?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Badge({ children, active, className, onClick }: BadgeProps) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-wide transition-all duration-200",
        active
          ? "bg-brand-navy text-white shadow-sm"
          : "border border-slate-200 text-slate-600 hover:border-brand-navy/30 hover:text-brand-navy",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </Tag>
  );
}
