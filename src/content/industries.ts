import {
  HeartPulse,
  Landmark,
  Store,
  GraduationCap,
  Building2,
  Hotel,
  Truck,
  Factory,
} from "lucide-react";
import type { Industry } from "@/types/content";

export const industries: Industry[] = [
  { icon: HeartPulse, title: "Healthcare", description: "EHR, Telemedicine, and AI diagnostic software." },
  { icon: Landmark, title: "Finance & Banking", description: "Fintech portals, secure gateways, and automated ledgers." },
  { icon: Store, title: "Retail & eCommerce", description: "Omnichannel marketplaces and inventory engines." },
  { icon: GraduationCap, title: "Education", description: "LMS portals, virtual classrooms, and campus management." },
  { icon: Building2, title: "Real Estate", description: "Property management and virtual touring platforms." },
  { icon: Hotel, title: "Hospitality", description: "Hotel reservation networks and guest experience apps." },
  { icon: Truck, title: "Logistics", description: "Fleet tracking and automated supply chain routing." },
  { icon: Factory, title: "Manufacturing", description: "Factory automation and IoT telemetry monitoring." },
];
