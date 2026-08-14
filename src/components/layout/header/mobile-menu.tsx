"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/content/nav";
import { ANIMATION } from "@/lib/constants";

interface MobileMenuProps {
  isScrolled?: boolean;
}

export function MobileMenu({ isScrolled = false }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative z-50 flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors cursor-pointer",
          isOpen
            ? "text-ink-950 hover:bg-slate-100"
            : isScrolled
              ? "text-ink-950 hover:bg-slate-100"
              : "text-white hover:bg-white/10"
        )}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: ANIMATION.duration.fast }}
            className="fixed inset-0 top-0 z-40 bg-white"
          >
            {/* Spacer for header height */}
            <div className="h-16" />

            <nav className="flex h-[calc(100%-4rem)] flex-col overflow-y-auto px-6 pt-4 pb-8">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <>
                        <span className="block px-4 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-slate-400">
                          {item.label}
                        </span>
                        {item.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            onClick={closeMenu}
                            className="block rounded-[12px] px-4 py-3 text-[17px] font-medium text-ink-950 transition-colors hover:bg-slate-50"
                          >
                            {child.label}
                          </a>
                        ))}
                      </>
                    ) : (
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="block rounded-[12px] px-4 py-3 text-[17px] font-medium text-ink-950 transition-colors hover:bg-slate-50"
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-6">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-[16px] bg-brand-navy px-8 py-4 text-base font-semibold text-white shadow-md transition-all duration-200 ease-out hover:bg-brand-blue hover:shadow-lg active:scale-[0.98] cursor-pointer"
                >
                  Start a Project
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
