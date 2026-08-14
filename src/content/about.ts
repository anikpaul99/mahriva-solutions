import {
  Cpu,
  Cloud,
  Code2,
  BarChart3,
} from "lucide-react";
import type { AboutContent } from "@/types/content";

export const aboutContent: AboutContent = {
  eyebrow: "ABOUT MAHRIVA",
  title: "Engineering Tomorrow's Digital World",
  paragraphs: [
    "Mahriva Solutions Limited is a technology-driven software company delivering innovative digital solutions for businesses of every scale. From AI-powered applications and enterprise systems to eCommerce platforms and custom software, we transform complex ideas into intuitive digital products.",
    "Headquartered in Dhaka, Bangladesh, we serve an international market by fusing cutting-edge software architecture with modern user experiences.",
  ],
  stats: [
    { value: "10+", numericValue: 10, suffix: "+", label: "Technology Solutions" },
    { value: "20+", numericValue: 20, suffix: "+", label: "Digital Projects" },
    { value: "10+", numericValue: 10, suffix: "+", label: "Business Domains" },
    { value: "24/7", label: "Digital Support" },
  ],
  pillars: [
    {
      icon: Cpu,
      title: "AI & Automation",
      description:
        "Predictive analytics, natural language processing, and deep algorithmic workflows.",
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description:
        "Resilient, high-availability architecture deployed across global datacenters.",
    },
    {
      icon: Code2,
      title: "Custom Software",
      description:
        "Bespoke enterprise applications tailored strictly to your business rules.",
    },
    {
      icon: BarChart3,
      title: "Data Engineering",
      description:
        "Turn raw business data into real-time decision intelligence dashboards.",
    },
  ],
};
