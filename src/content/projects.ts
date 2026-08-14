import type { Project, ProjectFilter } from "@/types/content";

export const projectFilters: ProjectFilter[] = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI" },
  { value: "erp", label: "ERP" },
  { value: "accounting", label: "Accounting" },
  { value: "ecommerce", label: "eCommerce" },
  { value: "booking", label: "Booking" },
  { value: "healthcare", label: "Healthcare" },
  { value: "crm", label: "CRM" },
  { value: "education", label: "Education" },
  { value: "logistics", label: "Logistics" },
  { value: "saas", label: "SaaS" },
  { value: "automation", label: "Automation" },
];

export const projects: Project[] = [
  { id: 1, number: "01", title: "AI Business Intelligence Platform", category: "ai", categoryLabel: "Artificial Intelligence", description: "Predictive analytics engine providing enterprise metric forecasting.", tags: ["Python", "OpenAI", "React", "Docker"] },
  { id: 2, number: "02", title: "Smart Accounting Management System", category: "accounting", categoryLabel: "Accounting & Finance", description: "Automated ledger reconciliation with direct banking API hooks.", tags: ["Laravel", "PHP", "MySQL", "Vue"] },
  { id: 3, number: "03", title: "Enterprise Resource Planning Suite", category: "erp", categoryLabel: "ERP Solutions", description: "Multi-branch supply chain, HR, and asset tracking ecosystem.", tags: ["Node.js", "PostgreSQL", "Redis"] },
  { id: 4, number: "04", title: "Next-Gen eCommerce Platform", category: "ecommerce", categoryLabel: "eCommerce", description: "Sub-second storefront engine built for high-throughput clearance sales.", tags: ["React", "Stripe API", "Node.js"] },
  { id: 5, number: "05", title: "Hotel & Resort Booking Platform", category: "booking", categoryLabel: "Booking System", description: "Real-time room reservation with channel management sync.", tags: ["Laravel", "REST API", "Tailwind"] },
  { id: 6, number: "06", title: "Healthcare Management System", category: "healthcare", categoryLabel: "Healthcare", description: "HIPAA-compliant EHR portal with automated patient scheduling.", tags: ["TypeScript", "AWS", "MySQL"] },
  { id: 7, number: "07", title: "AI Customer Support Assistant", category: "ai", categoryLabel: "AI / Automation", description: "Conversational bot trained on custom enterprise knowledge bases.", tags: ["OpenAI", "Python", "FastAPI"] },
  { id: 8, number: "08", title: "Inventory & Warehouse Platform", category: "erp", categoryLabel: "Inventory", description: "RFID and barcode telemetry suite for multi-site distribution.", tags: ["PHP", "Laravel", "Docker"] },
  { id: 9, number: "09", title: "HR & Payroll Management Platform", category: "erp", categoryLabel: "HR Management", description: "Automated tax deduction, attendance logging, and payroll processing.", tags: ["Node.js", "React", "PostgreSQL"] },
  { id: 10, number: "10", title: "Restaurant POS & Management", category: "automation", categoryLabel: "Restaurant Tech", description: "Cloud point-of-sale platform linked directly to kitchen display systems.", tags: ["Vue.js", "Firebase", "Node.js"] },
  { id: 11, number: "11", title: "Real Estate Property Platform", category: "saas", categoryLabel: "Real Estate", description: "Virtual tour streaming portal with automated lease agreement processing.", tags: ["React", "AWS S3", "Laravel"] },
  { id: 12, number: "12", title: "School & Education ERP", category: "education", categoryLabel: "Education", description: "Comprehensive portal for student records, grading, and fee processing.", tags: ["PHP", "MySQL", "Bootstrap"] },
  { id: 13, number: "13", title: "Logistics & Fleet Tracking Platform", category: "logistics", categoryLabel: "Logistics", description: "GPS telematics dashboard with automated route optimization.", tags: ["Node.js", "WebSockets", "MongoDB"] },
  { id: 14, number: "14", title: "CRM & Sales Automation Platform", category: "crm", categoryLabel: "CRM", description: "Visual lead funnel management with integrated email nurture sequences.", tags: ["Laravel", "Vue.js", "Redis"] },
  { id: 15, number: "15", title: "Telemedicine & Doctor Portal", category: "healthcare", categoryLabel: "Healthcare", description: "Secure video consultation engine with e-prescription dispatch.", tags: ["WebRTC", "React", "Node.js"] },
  { id: 16, number: "16", title: "B2B Digital Marketplace", category: "ecommerce", categoryLabel: "Marketplace", description: "Multi-vendor wholesale trade platform with escrow payment options.", tags: ["Laravel", "Stripe", "MySQL"] },
  { id: 17, number: "17", title: "Executive Analytics Dashboard", category: "ai", categoryLabel: "Data Analytics", description: "Executive dashboard displaying real-time KPI aggregations.", tags: ["D3.js", "Python", "React"] },
  { id: 18, number: "18", title: "Subscription SaaS Engine", category: "saas", categoryLabel: "SaaS", description: "Recurring billing platform with tiered entitlement enforcement.", tags: ["Node.js", "Stripe API", "PostgreSQL"] },
  { id: 19, number: "19", title: "AI Recommendation Engine", category: "ai", categoryLabel: "Artificial Intelligence", description: "Personalization microservice for e-commerce search algorithms.", tags: ["Python", "TensorFlow", "REST API"] },
  { id: 20, number: "20", title: "Smart Business Automation Platform", category: "automation", categoryLabel: "Automation", description: "No-code event triggering engine connecting internal microservices.", tags: ["Node.js", "Redis", "Docker"] },
];
