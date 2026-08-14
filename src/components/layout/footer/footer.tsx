"use client";

import Image from "next/image";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui";
import { siteConfig } from "@/content/site-config";

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logo/mahriva-logo.jpg"
                alt="Mahriva Solutions"
                width={44}
                height={44}
                className="rounded-[8px]"
              />
              <span className="text-[15px] font-semibold tracking-[0.04em]">
                MAHRIVA SOLUTIONS LIMITED
              </span>
            </div>
            <p className="mb-3 text-[15px] italic text-slate-400">
              &ldquo;Intelligent Solutions. Limitless Possibilities.&rdquo;
            </p>
            <p className="text-[15px] leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-[14px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              Navigation
            </h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Projects", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-[15px] text-slate-400 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="mb-4 text-[14px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              Solutions
            </h4>
            <ul className="space-y-3">
              {[
                "AI Applications",
                "Enterprise ERP",
                "eCommerce Platforms",
                "Accounting Software",
                "Cloud Architecture",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-[15px] text-slate-400 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office */}
          <div>
            <h4 className="mb-4 text-[14px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              Office
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.5} />
                <span className="text-[15px] text-slate-400">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.5} />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[15px] text-slate-400 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.5} />
                <a
                  href={`tel:${siteConfig.phones[0].replace(/[\s-]/g, "")}`}
                  className="text-[15px] text-slate-400 transition-colors hover:text-white"
                >
                  {siteConfig.phones[0]}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <Container className="flex items-center justify-between py-6">
          <p className="text-[13px] text-slate-400">
            © 2026 Mahriva Solutions Limited. All Rights Reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </Container>
      </div>
    </footer>
  );
}
