import {
  Bot,
  Code2,
  Globe,
  Smartphone,
  Workflow,
  Calculator,
  ShoppingCart,
  CalendarCheck2,
  Users,
  Settings2,
  CloudCog,
  GitBranch,
  PieChart,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    id: 1,
    number: "01",
    title: "AI & Machine Learning",
    description:
      "Custom neural networks, LLM integrations, predictive forecasting, and automated intelligent workflows.",
    icon: Bot,
  },
  {
    id: 2,
    number: "02",
    title: "Custom Software",
    description:
      "Tailor-made web and desktop software built with robust backends and resilient architectures.",
    icon: Code2,
  },
  {
    id: 3,
    number: "03",
    title: "Web Application Dev",
    description:
      "Ultra-fast, progressive web applications designed for scale, speed, and cross-browser reliability.",
    icon: Globe,
  },
  {
    id: 4,
    number: "04",
    title: "Mobile App Dev",
    description:
      "Native and cross-platform iOS & Android mobile applications engineered for high performance.",
    icon: Smartphone,
  },
  {
    id: 5,
    number: "05",
    title: "ERP Solutions",
    description:
      "Integrated Enterprise Resource Planning platforms unifying logistics, HR, finance, and operations.",
    icon: Workflow,
  },
  {
    id: 6,
    number: "06",
    title: "Accounting Systems",
    description:
      "Automated invoicing, tax compliance, ledger synchronization, and financial reporting suites.",
    icon: Calculator,
  },
  {
    id: 7,
    number: "07",
    title: "eCommerce Development",
    description:
      "Scalable online store engines with custom checkout funnels, inventory sync, and multi-currency payment gates.",
    icon: ShoppingCart,
  },
  {
    id: 8,
    number: "08",
    title: "Booking Systems",
    description:
      "Real-time reservation platforms for hospitality, medical clinics, and service industries.",
    icon: CalendarCheck2,
  },
  {
    id: 9,
    number: "09",
    title: "CRM Solutions",
    description:
      "Customer relationship management suites that track sales pipelines and automate client engagement.",
    icon: Users,
  },
  {
    id: 10,
    number: "10",
    title: "API Development",
    description:
      "High-throughput RESTful & GraphQL microservices designed for seamless multi-platform communication.",
    icon: Settings2,
  },
  {
    id: 11,
    number: "11",
    title: "Cloud Solutions",
    description:
      "AWS, Azure, and Google Cloud deployment, containerization, serverless setups, and CI/CD automation.",
    icon: CloudCog,
  },
  {
    id: 12,
    number: "12",
    title: "Workflow Automation",
    description:
      "Eliminate repetitive manual tasks with custom bots, event-driven pipelines, and system connectors.",
    icon: GitBranch,
  },
  {
    id: 13,
    number: "13",
    title: "Data Analytics",
    description:
      "Transform raw operational logs into interactive BI dashboards and actionable growth insights.",
    icon: PieChart,
  },
  {
    id: 14,
    number: "14",
    title: "UI/UX Design",
    description:
      "Futuristic, accessible, and user-centric digital interfaces designed to maximize retention and conversions.",
    icon: Sparkles,
  },
  {
    id: 15,
    number: "15",
    title: "Digital Transformation",
    description:
      "Comprehensive technical modernizations helping legacy organizations transition into digital leaders.",
    icon: RefreshCw,
  },
];
