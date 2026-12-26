import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { canIndex, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!canIndex || !siteUrl) return [];

  return [
    { url: new URL("/", siteUrl).href },
    ...projects.map(({ slug, screenshots }) => ({
      url: new URL(`/projects/${slug}`, siteUrl).href,
      images: [new URL(screenshots[0].src, siteUrl).href],
    })),
  ];
}
