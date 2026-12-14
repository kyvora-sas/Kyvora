import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/donate/resultado", "/en/support/result"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
