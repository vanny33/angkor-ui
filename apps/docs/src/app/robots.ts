import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://angkor-ui.toolskh.com/sitemap.xml",
    host: "https://angkor-ui.toolskh.com",
  };
}
