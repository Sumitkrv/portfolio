import type { MetadataRoute } from "next";
import { absoluteSiteUrl, canIndex } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers need access to see the noindex directive on preview pages.
    rules: { userAgent: "*", allow: "/" },
    sitemap: canIndex ? absoluteSiteUrl("/sitemap.xml") : undefined,
  };
}
