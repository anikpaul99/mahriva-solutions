"use client";

import { Section, Container, SectionHeading, IconTile } from "@/components/ui";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { ecosystemNodes } from "@/content/ecosystem";
import { motion } from "framer-motion";

export function Ecosystem() {
  return (
    <Section id="ecosystem" variant="muted" ariaLabelledBy="ecosystem-heading">
      <Container>
        <SectionHeading
          eyebrow="ECOSYSTEM"
          title="Our Technology Universe"
          description="An interconnected galaxy of advanced software frameworks, AI models, and infrastructure standards."
          centered
          id="ecosystem-heading"
        />

        <StaggerGroup className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
          {ecosystemNodes.map((node, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex flex-col items-center gap-3 rounded-[20px] border border-slate-200/80 bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <IconTile icon={node.icon} />
              <span className="text-[14px] font-semibold text-ink-950">
                {node.title}
              </span>
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
