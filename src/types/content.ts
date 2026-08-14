import type { LucideIcon } from "lucide-react";

/* ── Navigation ── */
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

/* ── Site Config ── */
export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phones: string[];
  address: string;
  url: string;
}

/* ── Hero ── */
export interface HeroContent {
  badge: string;
  headline: string;
  headlineAccent: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
}

/* ── About ── */
export interface StatItem {
  value: string;
  numericValue?: number;
  suffix?: string;
  label: string;
}

export interface PillarCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  stats: StatItem[];
  pillars: PillarCard[];
}

/* ── Ecosystem ── */
export interface EcosystemNode {
  icon: LucideIcon;
  title: string;
}

/* ── Services ── */
export interface Service {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

/* ── Projects ── */
export type ProjectCategory =
  | "all"
  | "ai"
  | "erp"
  | "accounting"
  | "ecommerce"
  | "booking"
  | "healthcare"
  | "crm"
  | "education"
  | "logistics"
  | "saas"
  | "automation";

export interface Project {
  id: number;
  number: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
}

export interface ProjectFilter {
  value: ProjectCategory;
  label: string;
}

/* ── AI Capabilities ── */
export interface AiChip {
  icon: LucideIcon;
  label: string;
}

export interface MultiverseCard {
  tag: string;
  title: string;
  description: string;
}

/* ── Industries ── */
export interface Industry {
  icon: LucideIcon;
  title: string;
  description: string;
}

/* ── Why Mahriva ── */
export interface Differentiator {
  title: string;
  description: string;
}

/* ── Process ── */
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

/* ── Tech Stack ── */
export interface TechPill {
  name: string;
}

/* ── Testimonials ── */
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  rating: number;
}

/* ── FAQ ── */
export interface FaqItem {
  question: string;
  answer: string;
}
