"use client";

import { Star } from "lucide-react";
import { Section, Container, SectionHeading, Card } from "@/components/ui";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { testimonials } from "@/content/testimonials";
import { motion } from "framer-motion";

export function Testimonials() {
  return (
    <Section id="testimonials" ariaLabelledBy="testimonials-heading">
      <Container>
        <SectionHeading
          eyebrow="TESTIMONIALS"
          title="Client Voices"
          centered
          id="testimonials-heading"
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={staggerItem}>
              <Card className="flex h-full flex-col">
                {/* Stars */}
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-accent-amber text-accent-amber"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-6 flex-1 text-[16px] leading-relaxed text-slate-600 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div>
                  <p className="text-[16px] font-semibold text-ink-950">
                    {t.author}
                  </p>
                  <p className="text-[14px] text-slate-400">{t.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
