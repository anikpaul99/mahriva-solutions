"use client";

import Image from "next/image";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";
import { Container, Button } from "@/components/ui";
import { NavDropdown } from "./nav-dropdown";
import { MobileMenu } from "./mobile-menu";
import { navItems } from "@/content/nav";

export function Header() {
  const { scrollY } = useScrollDirection();
  const isScrolled = scrollY > 80;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-xs"
          : "bg-transparent"
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-all duration-300",
          isScrolled ? "h-16 lg:h-[72px]" : "h-16 lg:h-20"
        )}
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <Image
            src="/images/logo/mahriva-logo.jpg"
            alt="Mahriva Solutions"
            width={36}
            height={36}
            className="rounded-[8px]"
            priority
          />
          <span
            className={cn(
              "text-[15px] font-semibold tracking-[0.04em] transition-colors",
              isScrolled ? "text-ink-950" : "text-white"
            )}
          >
            MAHRIVA
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navItems.map((item) =>
            item.children ? (
              <NavDropdown key={item.label} item={item} />
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-[15px] font-medium text-ink-950/80 transition-colors hover:text-ink-950"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            as="a"
            href="#contact"
            size="sm"
            className="hidden lg:inline-flex"
          >
            Start a Project
          </Button>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
