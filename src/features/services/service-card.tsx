import { ArrowRight } from "lucide-react";
import { Card, IconTile } from "@/components/ui";
import type { Service } from "@/types/content";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-slate-400">
          {service.number}
        </span>
      </div>
      <IconTile icon={service.icon} className="mb-4" />
      <h3 className="mb-2 text-[20px] font-semibold text-ink-950">
        {service.title}
      </h3>
      <p className="mb-4 text-[15px] leading-relaxed text-slate-600">
        {service.description}
      </p>
      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-navy transition-colors hover:text-accent-amber"
      >
        Explore
        <ArrowRight className="h-3.5 w-3.5" />
      </a>
    </Card>
  );
}
