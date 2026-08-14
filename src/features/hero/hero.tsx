"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container, Button } from "@/components/ui";
import { heroContent } from "@/content/hero";
import { fadeUp } from "@/components/motion/variants";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ANIMATION } from "@/lib/constants";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const variants = prefersReduced ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : fadeUp;

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-gradient-to-b from-ink-950 to-ink-900"
    >
      {/* Subtle ambient gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-brand-navy/20 blur-[120px]" />
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-brand-teal/10 blur-[100px]" />
      </div>

      <Container className="relative z-10 py-28 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Column */}
          <div>
            {/* Badge */}
            <motion.div
              variants={variants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1, duration: ANIMATION.duration.reveal, ease: ANIMATION.ease }}
              className="mb-8"
            >
              <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[13px] font-medium uppercase tracking-[0.08em] text-accent-amber backdrop-blur-sm">
                {heroContent.badge}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={variants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2, duration: ANIMATION.duration.reveal, ease: ANIMATION.ease }}
              className="mb-6 text-[40px] font-medium leading-[1.05] tracking-tight text-white md:text-[56px] lg:text-[clamp(3.5rem,5.5vw,4.5rem)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {heroContent.headline}
              <br />
              <span className="text-brand-blue">
                {heroContent.headlineAccent}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={variants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.35, duration: ANIMATION.duration.reveal, ease: ANIMATION.ease }}
              className="mb-10 max-w-[55ch] text-[17px] leading-relaxed text-slate-400 md:text-[19px]"
            >
              {heroContent.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={variants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5, duration: ANIMATION.duration.reveal, ease: ANIMATION.ease }}
              className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
            >
              <Button as="a" href="#projects" size="lg">
                {heroContent.primaryCta}
              </Button>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-[16px] border border-white/30 bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
              >
                {heroContent.secondaryCta}
              </a>
            </motion.div>
          </div>

          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] max-h-[520px] w-full overflow-hidden rounded-[28px]">
              <Image
                src="/images/hero-abstract.jpg"
                alt="Abstract visualization of intelligent data flow"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 0px, 50vw"
                priority
              />
              {/* Blend edges into dark background */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-ink-950/30" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent to-ink-950/40" />
              {/* Subtle shimmer */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 transition-colors hover:text-white/70"
        aria-label="Scroll to next section"
      >
        <motion.div
          animate={prefersReduced ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </a>
    </section>
  );
}
