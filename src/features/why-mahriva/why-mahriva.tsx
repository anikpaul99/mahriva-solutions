"use client";

import { Check } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { differentiators } from "@/content/why-mahriva";
import { motion } from "framer-motion";

export function WhyMahriva() {
  return (
    <Section id="why-mahriva" ariaLabelledBy="why-heading">
      <Container>
        <SectionHeading
          eyebrow="THE MAHRIVA ADVANTAGE"
          title="Why Businesses Choose Mahriva"
          id="why-heading"
        />

        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {differentiators.map((d, i) => (
            <motion.div key={i} variants={staggerItem} className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy">
                <Check className="h-4 w-4" strokeWidth={2} />
              </div>
              <div>
                <h3 className="mb-1 text-[18px] font-semibold text-ink-950">
                  {d.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-600">
                  {d.description}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
