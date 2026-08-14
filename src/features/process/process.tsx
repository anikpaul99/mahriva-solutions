"use client";

import { Section, Container, SectionHeading } from "@/components/ui";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { processSteps } from "@/content/process";
import { motion } from "framer-motion";

export function Process() {
  return (
    <Section id="process" ariaLabelledBy="process-heading">
      <Container>
        <SectionHeading
          eyebrow="METHODOLOGY"
          title="Our 8-Step Development Blueprint"
          id="process-heading"
        />

        <StaggerGroup className="relative">
          {/* Connecting line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-slate-200 md:hidden" />

          <div className="grid gap-0 md:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="relative flex gap-5 py-6 md:flex-col md:gap-0 md:py-0"
              >
                {/* Step number */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-[15px] font-bold text-accent-amber md:mb-4">
                  {step.number}
                </div>
                <div>
                  <h3 className="mb-1 text-[18px] font-semibold text-ink-950">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </StaggerGroup>
      </Container>
    </Section>
  );
}
