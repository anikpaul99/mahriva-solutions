import { SITE_URL } from "@/lib/constants";

export const seoDefaults = {
  title: "Mahriva Solutions Limited | AI-Powered Software & Digital Solutions",
  description:
    "Mahriva Solutions Limited delivers AI-powered software, ERP, accounting, eCommerce, booking, automation and custom digital solutions for modern businesses.",
  keywords:
    "AI, Software Development, ERP, Accounting Software, eCommerce, Booking Systems, CRM, Dhaka, Bangladesh, Mahriva Solutions",
  openGraph: {
    title:
      "Mahriva Solutions Limited | Intelligent Solutions. Limitless Possibilities.",
    description:
      "AI-Powered enterprise software, web applications, and digital transformation solutions.",
    url: SITE_URL,
    type: "website" as const,
  },
};
