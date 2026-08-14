import { Hero } from "@/features/hero/hero";
import { About } from "@/features/about/about";
import { Ecosystem } from "@/features/ecosystem/ecosystem";
import { Services } from "@/features/services/services";
import { Projects } from "@/features/projects/projects";
import { AiCapabilities } from "@/features/ai-capabilities/ai-capabilities";
import { Industries } from "@/features/industries/industries";
import { WhyMahriva } from "@/features/why-mahriva/why-mahriva";
import { Process } from "@/features/process/process";
import { TechStackMarquee } from "@/features/tech-stack/tech-stack-marquee";
import { Testimonials } from "@/features/testimonials/testimonials";
import { Faq } from "@/features/faq/faq";
import { CtaBand } from "@/features/cta-band/cta-band";
import { Contact } from "@/features/contact/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Ecosystem />
      <Services />
      <Projects />
      <AiCapabilities />
      <Industries />
      <WhyMahriva />
      <Process />
      <TechStackMarquee />
      <Testimonials />
      <Faq />
      <CtaBand />
      <Contact />
    </>
  );
}
