"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section, Container, SectionHeading, Badge, Card, Modal } from "@/components/ui";
import { projects, projectFilters } from "@/content/projects";
import type { ProjectCategory, Project } from "@/types/content";
import { ANIMATION } from "@/lib/constants";
import { Reveal } from "@/components/motion/reveal";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleClose = useCallback(() => setSelectedProject(null), []);

  return (
    <Section id="projects" variant="muted" ariaLabelledBy="projects-heading">
      <Container>
        <SectionHeading
          eyebrow="PORTFOLIO"
          title="20 Signature Digital Projects"
          description="Filter through our enterprise software deployments, AI platforms, and SaaS products."
          id="projects-heading"
        />

        {/* Filter Bar */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <Badge
              key={f.value}
              active={activeFilter === f.value}
              onClick={() => setActiveFilter(f.value)}
            >
              {f.label}
            </Badge>
          ))}
        </Reveal>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: ANIMATION.duration.normal,
                  ease: ANIMATION.ease,
                }}
              >
                <Card className="flex h-full flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-slate-400">
                      PROJECT {project.number}
                    </span>
                    <span className="text-[12px] font-medium text-brand-navy">
                      {project.categoryLabel}
                    </span>
                  </div>
                  <h3 className="mb-2 text-[18px] font-semibold text-ink-950 md:text-[20px]">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-[15px] leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[12px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-navy transition-colors hover:text-accent-amber cursor-pointer"
                  >
                    View case study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <Modal
          isOpen={!!selectedProject}
          onClose={handleClose}
          title={selectedProject?.title}
        >
          {selectedProject && (
            <div>
              <span className="mb-3 inline-block text-[13px] font-medium uppercase tracking-[0.08em] text-accent-amber">
                {selectedProject.categoryLabel}
              </span>
              <h2 className="mb-3 text-[28px] font-semibold text-ink-950">
                {selectedProject.title}
              </h2>
              <p className="mb-6 text-[17px] leading-relaxed text-slate-600">
                {selectedProject.description}
              </p>

              <h4 className="mb-2 text-[16px] font-semibold text-brand-navy">
                Business Challenge
              </h4>
              <p className="mb-5 text-[15px] leading-relaxed text-slate-600">
                Organizations required a fault-tolerant solution capable of
                processing rapid transactional bursts while maintaining
                sub-second user responsiveness.
              </p>

              <h4 className="mb-2 text-[16px] font-semibold text-brand-navy">
                Our Technical Solution
              </h4>
              <p className="mb-6 text-[15px] leading-relaxed text-slate-600">
                Mahriva Solutions engineered a micro-service architecture
                powered by {selectedProject.tags.join(", ")}, optimizing
                database queries and implementing multi-layer caching.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-brand-navy/5 px-3 py-1.5 text-[13px] font-medium text-brand-navy"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={handleClose}
                className="inline-flex items-center gap-2 rounded-[16px] bg-accent-amber px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-accent-amber-dark"
              >
                Inquire About Similar Product
              </a>
            </div>
          )}
        </Modal>
      </Container>
    </Section>
  );
}
