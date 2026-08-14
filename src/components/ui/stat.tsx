"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import type { StatItem } from "@/types/content";

interface StatProps {
  stat: StatItem;
}

export function Stat({ stat }: StatProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          if (stat.numericValue != null) {
            const target = stat.numericValue;
            const increment = target / 30;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                setCount(target);
                clearInterval(timer);
              } else {
                setCount(Math.ceil(current));
              }
            }, 40);
            return () => clearInterval(timer);
          }
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.numericValue, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <p
        className={cn(
          "text-[40px] font-bold leading-none tracking-tight md:text-[48px]",
          "text-accent-amber"
        )}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {stat.numericValue != null ? `${count}${stat.suffix ?? ""}` : stat.value}
      </p>
      <p className="mt-2 text-[15px] text-slate-600">{stat.label}</p>
    </div>
  );
}
