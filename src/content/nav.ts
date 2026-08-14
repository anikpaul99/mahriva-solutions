import type { NavItem } from "@/types/content";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  {
    label: "Company",
    href: "#",
    children: [
      { label: "About", href: "#about" },
      { label: "Ecosystem", href: "#ecosystem" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    label: "Solutions",
    href: "#",
    children: [
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "AI", href: "#ai-capabilities" },
      { label: "Industries", href: "#industries" },
      { label: "Process", href: "#process" },
    ],
  },
  { label: "Contact", href: "#contact" },
];
