import type { Metadata } from "next";
import { portfolio } from "@/data/portfolio";
import { absoluteSiteUrl, canIndex } from "@/lib/site";

export const homeTitle = `${portfolio.name} | ${portfolio.title} · ${portfolio.institutionShort} ${portfolio.graduation}`;
export const siteRobots: Metadata["robots"] = canIndex
  ? { index: true, follow: true, "max-image-preview": "large" }
  : { index: false, follow: false };

export function pageMetadata({
  title,
  description,
  path,
  shareImage = "/share-image",
  imageAlt = `${portfolio.name}, ${portfolio.title}, ${portfolio.institutionShort} Class of ${portfolio.graduation}`,
}: {
  title: string;
  description: string;
  path: string;
  shareImage?: string;
  imageAlt?: string;
}): Metadata {
  const url = absoluteSiteUrl(path);
  const image = absoluteSiteUrl(shareImage);
  const images = image
    ? [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
          type: "image/png",
        },
      ]
    : undefined;

  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      title,
      description,
      url,
      type: path === "/" ? "profile" : "website",
      locale: "en_IN",
      siteName: portfolio.name,
      images,
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
      images,
    },
  };
}
