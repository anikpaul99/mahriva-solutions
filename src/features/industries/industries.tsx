"use client";

import { Section, Container, SectionHeading, IconTile } from "@/components/ui";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { industries } from "@/content/industries";
import { motion } from "framer-motion";

export function Industries() {
  return (
    <Section id="industries" variant="muted" ariaLabelledBy="industries-heading">
      <Container>
        <SectionHeading
          eyebrow="VERTICALS"
          title="Industries We Empower"
          centered
          id="industries-heading"
        />

        <StaggerGroup className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex flex-col items-center gap-3 rounded-[20px] border border-slate-200/80 bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <IconTile icon={industry.icon} />
              <h3 className="text-[16px] font-semibold text-ink-950">
                {industry.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-slate-600">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
