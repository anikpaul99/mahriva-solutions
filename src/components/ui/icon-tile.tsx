import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface IconTileProps {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md";
}

export function IconTile({ icon: Icon, className, size = "md" }: IconTileProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-[12px] bg-brand-navy/5 text-brand-navy",
        size === "md" ? "h-12 w-12" : "h-10 w-10",
        className
      )}
    >
      <Icon className={size === "md" ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.5} />
    </div>
  );
}
