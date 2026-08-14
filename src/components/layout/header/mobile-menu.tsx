"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui";
import { navItems } from "@/content/nav";
import { ANIMATION } from "@/lib/constants";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-[10px] text-ink-950 transition-colors hover:bg-slate-100 cursor-pointer"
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
            className="fixed inset-0 top-16 z-40 bg-white"
          >
            <nav className="flex h-full flex-col px-6 pt-8">
              <div className="flex flex-col gap-2">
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
                            onClick={() => setIsOpen(false)}
                            className="block rounded-[12px] px-4 py-3 text-[17px] font-medium text-ink-950 transition-colors hover:bg-slate-50"
                          >
                            {child.label}
                          </a>
                        ))}
                      </>
                    ) : (
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block rounded-[12px] px-4 py-3 text-[17px] font-medium text-ink-950 transition-colors hover:bg-slate-50"
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-auto pb-8 pt-6">
                <Button
                  as="a"
                  href="#contact"
                  size="lg"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Start a Project
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
