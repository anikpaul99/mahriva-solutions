export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahrivasolutions.com";

export const SECTION_IDS = {
  home: "home",
  about: "about",
  ecosystem: "ecosystem",
  services: "services",
  projects: "projects",
  ai: "ai-capabilities",
  industries: "industries",
  whyMahriva: "why-mahriva",
  process: "process",
  techStack: "tech-stack",
  testimonials: "testimonials",
  faq: "faq",
  cta: "cta",
  contact: "contact",
} as const;

export const ANIMATION = {
  duration: {
    micro: 0.15,
    fast: 0.2,
    normal: 0.4,
    reveal: 0.5,
    slow: 0.6,
    modal: 0.3,
  },
  ease: [0.16, 1, 0.3, 1] as const,
  stagger: 0.06,
  staggerMax: 10,
} as const;
