import { Section, Container, Marquee } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { techStack } from "@/content/tech-stack";

export function TechStackMarquee() {
  return (
    <Section variant="muted" className="py-10 md:py-14 lg:py-16">
      <Container>
        <Reveal className="mb-6 text-center">
          <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-accent-amber">
            TECHNOLOGIES
          </span>
          <h2 className="mt-2 text-[24px] font-semibold text-ink-950 md:text-[30px]">
            Powered by Modern Tech
          </h2>
        </Reveal>
      </Container>

      <Marquee speed={35}>
        {techStack.map((tech, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[14px] font-medium text-ink-950 shadow-xs whitespace-nowrap"
          >
            {tech.name}
          </span>
        ))}
      </Marquee>
    </Section>
  );
}
