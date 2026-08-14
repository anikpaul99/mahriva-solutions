"use client";

import { Section, Container, SectionHeading, Card, Stat, IconTile } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { aboutContent } from "@/content/about";
import { motion } from "framer-motion";

export function About() {
  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <Container>
        <SectionHeading
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
          id="about-heading"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Column */}
          <div>
            {aboutContent.paragraphs.map((p, i) => (
              <Reveal key={i}>
                <p className={`text-[17px] leading-relaxed text-slate-600 max-w-[65ch] ${i < aboutContent.paragraphs.length - 1 ? "mb-6" : "mb-10"}`}>
                  {p}
                </p>
              </Reveal>
            ))}

            {/* Stats */}
            <Reveal>
              <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                {aboutContent.stats.map((stat, i) => (
                  <Stat key={i} stat={stat} />
                ))}
              </div>
            </Reveal>
          </div>

          {/* Pillar Cards */}
          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutContent.pillars.map((pillar, i) => (
              <motion.div key={i} variants={staggerItem}>
                <Card>
                  <IconTile icon={pillar.icon} className="mb-4" />
                  <h3 className="mb-2 text-[18px] font-semibold text-ink-950">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </Section>
  );
}
