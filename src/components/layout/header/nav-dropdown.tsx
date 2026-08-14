"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/content";

interface NavDropdownProps {
  item: NavItem;
  isScrolled?: boolean;
}

export function NavDropdown({ item, isScrolled = false }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1 text-[15px] font-medium transition-colors cursor-pointer",
          isScrolled
            ? "text-ink-950/80 hover:text-ink-950"
            : "text-white/80 hover:text-white"
        )}
        aria-expanded={isOpen}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      {isOpen && (
        <div className="absolute left-1/2 top-full z-50 mt-3 min-w-[180px] -translate-x-1/2 rounded-[16px] border border-slate-200/80 bg-white p-2 shadow-lg animate-in fade-in slide-in-from-top-1 duration-150">
          {item.children?.map((child) => (
            <a
              key={child.label}
              href={child.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-[10px] px-4 py-2.5 text-[14px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-ink-950"
            >
              {child.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
