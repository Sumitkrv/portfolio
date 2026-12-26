import { statSync } from "node:fs";
import path from "node:path";
import { portfolio } from "@/data/portfolio";

const resume = statSync(path.join(process.cwd(), "public", "resume.pdf"), {
  throwIfNoEntry: false,
});
export const resumeHref =
  resume?.isFile() && resume.size > 0 ? "/resume.pdf" : undefined;

const siteOrigin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "");

export const siteUrl = siteOrigin ? new URL(siteOrigin).origin : undefined;
export const canIndex = process.env.VERCEL_ENV !== "preview";
export const emailHref = `mailto:${portfolio.email}`;

export function absoluteSiteUrl(pathname: string) {
  return siteUrl ? new URL(pathname, siteUrl).href : undefined;
}
