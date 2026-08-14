import { Container, Button } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";

export function CtaBand() {
  return (
    <section id="cta" className="bg-gradient-to-b from-ink-950 to-ink-900 py-20 md:py-28 lg:py-32">
      <Container className="text-center">
        <Reveal>
          <h2
            className="mx-auto mb-6 max-w-2xl text-[36px] font-medium leading-[1.1] tracking-tight text-white md:text-[52px] lg:text-[64px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Have An Idea?{" "}
            <span className="text-accent-amber">
              Let&apos;s Build The Future.
            </span>
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-[17px] leading-relaxed text-slate-400 md:text-[18px]">
            Tell us what you are building. Our engineering team will transform
            your concept into a production-grade, scalable digital product.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button as="a" href="#contact" size="lg">
              Start Your Project
            </Button>
            <a
              href="mailto:mahrivasolutions@gmail.com"
              className="inline-flex items-center justify-center gap-2 rounded-[16px] border border-white/30 bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
            >
              Talk To Mahriva
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
