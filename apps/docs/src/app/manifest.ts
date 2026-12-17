import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Angkor UI - Bilingual Khmer/English React Component Library",
    short_name: "Angkor UI",
    description:
      "Beautiful, accessible, animated copy-owned React components built for Khmer and international applications.",
    start_url: "/km",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#f59e0b",
    icons: [
      {
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
