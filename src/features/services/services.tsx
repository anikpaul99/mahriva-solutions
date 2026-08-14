"use client";

import { Section, Container, SectionHeading } from "@/components/ui";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { ServiceCard } from "./service-card";
import { services } from "@/content/services";
import { motion } from "framer-motion";

export function Services() {
  return (
    <Section id="services" ariaLabelledBy="services-heading">
      <Container>
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Full-Spectrum Digital Services"
          id="services-heading"
        />

        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {services.map((service) => (
            <motion.div key={service.id} variants={staggerItem}>
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
