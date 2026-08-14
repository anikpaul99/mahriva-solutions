import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { Header } from "@/components/layout/header/header";
import { Footer } from "@/components/layout/footer/footer";
import { seoDefaults } from "@/content/seo";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: seoDefaults.title,
  description: seoDefaults.description,
  keywords: seoDefaults.keywords,
  authors: [{ name: "Mahriva Solutions Limited" }],
  openGraph: {
    title: seoDefaults.openGraph.title,
    description: seoDefaults.openGraph.description,
    url: seoDefaults.openGraph.url,
    type: seoDefaults.openGraph.type,
    siteName: "Mahriva Solutions Limited",
  },
  twitter: {
    card: "summary_large_image",
    title: seoDefaults.openGraph.title,
    description: seoDefaults.openGraph.description,
  },
  other: {
    "theme-color": "#05070D",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Mahriva Solutions Limited",
              url: SITE_URL,
              logo: `${SITE_URL}/images/logo/mahriva-logo.jpg`,
              description: seoDefaults.description,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+880-1631-382236",
                contactType: "customer service",
                email: "mahrivasolutions@gmail.com",
                availableLanguage: ["English"],
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "232/C, Fokirapool, Motijheel",
                addressLocality: "Dhaka",
                postalCode: "1000",
                addressCountry: "BD",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
