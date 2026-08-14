import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mahriva Solutions Limited",
    short_name: "Mahriva",
    description:
      "AI-Powered Software & Digital Solutions for modern businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#05070D",
    icons: [
      {
        src: "/images/logo/mahriva-logo.jpg",
        sizes: "192x192",
        type: "image/jpeg",
      },
    ],
  };
}
