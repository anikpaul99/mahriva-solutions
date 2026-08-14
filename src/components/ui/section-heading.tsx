import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  id?: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered,
  id,
  dark,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-12 md:mb-16", centered && "text-center")}>
      <span
        className={cn(
          "mb-4 inline-block text-[13px] font-medium uppercase tracking-[0.08em]",
          dark ? "text-accent-amber" : "text-accent-amber"
        )}
      >
        {eyebrow}
      </span>
      <h2
        id={id}
        className={cn(
          "text-[30px] font-semibold leading-[1.15] tracking-tight md:text-[44px]",
          dark ? "text-white" : "text-ink-950",
          description ? "mb-4" : ""
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-[65ch] text-[17px] leading-relaxed",
            dark ? "text-slate-400" : "text-slate-600",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
