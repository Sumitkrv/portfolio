import { statSync } from "node:fs";
import path from "node:path";
import { portfolio } from "@/data/portfolio";

const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function parseSiteOrigin(value?: string) {
  if (!value?.trim()) return undefined;

  try {
    const url = new URL(value.trim());
    if (
      (url.protocol === "https:" ||
        (url.protocol === "http:" && localHosts.has(url.hostname))) &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    ) {
      return url;
    }
  } catch {
    return undefined;
  }
}

const resume = statSync(path.join(process.cwd(), "public", "resume.pdf"), {
  throwIfNoEntry: false,
});
export const resumeHref =
  resume?.isFile() && resume.size > 0 ? "/resume.pdf" : undefined;

const vercelOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const canonical = parseSiteOrigin(
  process.env.SITE_URL?.trim() || (vercelOrigin && `https://${vercelOrigin}`),
);
export const nonProductionDeployment = [
  process.env.VERCEL_ENV,
  process.env.VERCEL_TARGET_ENV,
].some((environment) => environment && environment !== "production");
export const siteUrl = canonical?.origin;
export const canIndex = Boolean(
  canonical?.protocol === "https:" &&
  !localHosts.has(canonical.hostname) &&
  !nonProductionDeployment,
);
export const emailHref = `mailto:${portfolio.email}`;

export function absoluteSiteUrl(pathname: string) {
  return siteUrl ? new URL(pathname, siteUrl).href : undefined;
}
