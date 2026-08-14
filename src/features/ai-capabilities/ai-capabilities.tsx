"use client";

import {
  Brain,
  TrendingUp,
  Bot,
  Eye,
  MessageSquare,
  Headset,
  SlidersHorizontal,
} from "lucide-react";
import { Section, Container, SectionHeading, Card } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup } from "@/components/motion/stagger-group";
import { staggerItem } from "@/components/motion/variants";
import { NeuralNetworkCanvas } from "./neural-network-canvas";
import { motion } from "framer-motion";
import type { AiChip, MultiverseCard } from "@/types/content";

const aiChips: AiChip[] = [
  { icon: Brain, label: "Machine Learning" },
  { icon: TrendingUp, label: "Predictive Analytics" },
  { icon: Bot, label: "Intelligent Automation" },
  { icon: Eye, label: "Computer Vision" },
  { icon: MessageSquare, label: "Natural Language Processing" },
  { icon: Headset, label: "AI Assistants" },
  { icon: SlidersHorizontal, label: "Recommendation Engines" },
];

const multiverseCards: MultiverseCard[] = [
  { tag: "AI CORE", title: "Neural Predictor v4", description: "Self-learning algorithmic engine." },
  { tag: "ERP SUITE", title: "Global Supply Sync", description: "Real-time cross-docking software." },
  { tag: "FINTECH", title: "Quantum Ledger", description: "Sub-millisecond settlement system." },
  { tag: "AUTOMATION", title: "Bot Matrix 9", description: "Zero-touch enterprise workflows." },
];

export function AiCapabilities() {
  return (
    <Section id="ai-capabilities" ariaLabelledBy="ai-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div>
            <Reveal>
              <span className="mb-4 inline-block text-[13px] font-medium uppercase tracking-[0.08em] text-accent-amber">
                NEURAL INTELLIGENCE
              </span>
              <h2
                id="ai-heading"
                className="mb-6 text-[30px] font-semibold leading-[1.15] tracking-tight text-ink-950 md:text-[44px]"
              >
                Where Intelligence Meets Innovation
              </h2>
              <p className="mb-8 max-w-[65ch] text-[17px] leading-relaxed text-slate-600 md:text-[20px]">
                We combine artificial intelligence, deep learning automation, and modern
                software engineering to build systems that adapt, optimize, and grow
                continuously.
              </p>
            </Reveal>

            <Reveal>
              <div className="flex flex-wrap gap-2">
                {aiChips.map((chip) => (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[14px] font-medium text-ink-950 shadow-xs"
                  >
                    <chip.icon className="h-4 w-4 text-brand-navy" strokeWidth={1.5} />
                    {chip.label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Interactive Neural Network */}
          <Reveal className="flex items-center justify-center">
            <NeuralNetworkCanvas />
          </Reveal>
        </div>

        {/* Multiverse Module Cards */}
        <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {multiverseCards.map((card, i) => (
            <motion.div key={i} variants={staggerItem}>
              <Card>
                <span className="mb-2 inline-block text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-amber">
                  {card.tag}
                </span>
                <h4 className="mb-1 text-[17px] font-semibold text-ink-950">
                  {card.title}
                </h4>
                <p className="text-[14px] text-slate-600">{card.description}</p>
              </Card>
            </motion.div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
