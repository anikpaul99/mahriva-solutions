"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Section, Container, SectionHeading, IconTile } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: FormErrors = {};

    const name = (data.get("name") as string).trim();
    const email = (data.get("email") as string).trim();
    const message = (data.get("message") as string).trim();

    if (!name) newErrors.name = "Please enter your full name.";
    if (!email || !email.includes("@")) newErrors.email = "Please enter a valid email.";
    if (!message) newErrors.message = "Please enter a message.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    // TODO: wire submit handler to backend/email service
    setSubmitted(true);
    form.reset();
  };

  return (
    <Section id="contact" ariaLabelledBy="contact-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info Column */}
          <div>
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="Connect With Our Team"
              id="contact-heading"
            />
            <Reveal>
              <p className="mb-8 max-w-[50ch] text-[17px] leading-relaxed text-slate-600">
                Ready to modernise your technological stack? Contact us today
                for a technical consultation.
              </p>
            </Reveal>

            <Reveal className="space-y-6">
              <div className="flex items-start gap-4">
                <IconTile icon={Mail} size="sm" />
                <div>
                  <h4 className="text-[15px] font-semibold text-ink-950">Email</h4>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[15px] text-slate-600 transition-colors hover:text-brand-navy"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <IconTile icon={Phone} size="sm" />
                <div>
                  <h4 className="text-[15px] font-semibold text-ink-950">Phone Numbers</h4>
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[\s-]/g, "")}`}
                      className="block text-[15px] text-slate-600 transition-colors hover:text-brand-navy"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-4">
                <IconTile icon={MapPin} size="sm" />
                <div>
                  <h4 className="text-[15px] font-semibold text-ink-950">Corporate Office</h4>
                  <p className="text-[15px] text-slate-600">{siteConfig.address}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form Column */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-md md:p-8"
            >
              {submitted ? (
                <div className="py-12 text-center">
                  <p className="mb-2 text-[20px] font-semibold text-success">
                    Thank you!
                  </p>
                  <p className="text-[15px] text-slate-600">
                    Project inquiry submitted successfully! Our team will contact
                    you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  {/* Name */}
                  <div className="mb-5">
                    <label htmlFor="contact-name" className="mb-1.5 block text-[14px] font-medium text-ink-950">
                      Full Name <span className="text-error">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      aria-describedby={errors.name ? "name-error" : undefined}
                      placeholder="John Doe"
                      className={cn(
                        "w-full rounded-[8px] border bg-white px-4 py-3 text-[15px] text-ink-950 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy",
                        errors.name ? "border-error" : "border-slate-200"
                      )}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-[13px] text-error">{errors.name}</p>
                    )}
                  </div>

                  {/* Email + Phone Row */}
                  <div className="mb-5 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-[14px] font-medium text-ink-950">
                        Email Address <span className="text-error">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        aria-required="true"
                        aria-describedby={errors.email ? "email-error" : undefined}
                        placeholder="john@company.com"
                        className={cn(
                          "w-full rounded-[8px] border bg-white px-4 py-3 text-[15px] text-ink-950 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy",
                          errors.email ? "border-error" : "border-slate-200"
                        )}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-[13px] text-error">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="mb-1.5 block text-[14px] font-medium text-ink-950">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="+880 1700-000000"
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-4 py-3 text-[15px] text-ink-950 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                      />
                    </div>
                  </div>

                  {/* Company + Service Row */}
                  <div className="mb-5 grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-company" className="mb-1.5 block text-[14px] font-medium text-ink-950">
                        Company
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        placeholder="Acme Inc."
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-4 py-3 text-[15px] text-ink-950 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-service" className="mb-1.5 block text-[14px] font-medium text-ink-950">
                        Required Service
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        className="w-full rounded-[8px] border border-slate-200 bg-white px-4 py-3 text-[15px] text-ink-950 outline-none transition-colors focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                      >
                        <option value="ai">AI &amp; Machine Learning</option>
                        <option value="custom">Custom Software</option>
                        <option value="erp">ERP &amp; Accounting</option>
                        <option value="ecommerce">eCommerce Development</option>
                        <option value="other">Other Solution</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label htmlFor="contact-message" className="mb-1.5 block text-[14px] font-medium text-ink-950">
                      Project Overview <span className="text-error">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      aria-required="true"
                      aria-describedby={errors.message ? "message-error" : undefined}
                      placeholder="Describe your vision, timeline, and goals..."
                      className={cn(
                        "w-full resize-none rounded-[8px] border bg-white px-4 py-3 text-[15px] text-ink-950 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy",
                        errors.message ? "border-error" : "border-slate-200"
                      )}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-[13px] text-error">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-[16px] bg-brand-navy px-8 py-4 text-base font-semibold text-white shadow-md transition-all duration-200 ease-out hover:bg-brand-blue hover:shadow-lg active:scale-[0.98] cursor-pointer"
                  >
                    Send Project Request
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
