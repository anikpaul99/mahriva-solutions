import { Section, Container, SectionHeading, Accordion } from "@/components/ui";
import { faqItems } from "@/content/faq";

export function Faq() {
  return (
    <Section id="faq" variant="muted" ariaLabelledBy="faq-heading">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="KNOWLEDGE BASE"
            title="Frequently Asked Questions"
            id="faq-heading"
          />
          <Accordion items={faqItems} />
        </div>
      </Container>
    </Section>
  );
}
