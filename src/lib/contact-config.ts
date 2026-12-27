import "server-only";
import { nonProductionDeployment, parseSiteOrigin } from "@/lib/site";

export function getContactConfig() {
  const {
    SITE_URL,
    RESEND_API_KEY,
    CONTACT_FROM_EMAIL,
    CONTACT_TURNSTILE_SITE_KEY,
    CONTACT_TURNSTILE_SECRET_KEY,
    UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN,
  } = process.env;

  if (
    nonProductionDeployment ||
    !RESEND_API_KEY ||
    !CONTACT_FROM_EMAIL ||
    !CONTACT_TURNSTILE_SITE_KEY ||
    !CONTACT_TURNSTILE_SECRET_KEY ||
    !UPSTASH_REDIS_REST_URL ||
    !UPSTASH_REDIS_REST_TOKEN
  )
    return undefined;

  try {
    const site = parseSiteOrigin(SITE_URL);
    const redis = new URL(UPSTASH_REDIS_REST_URL);
    if (
      !site ||
      redis.protocol !== "https:" ||
      redis.username ||
      redis.password
    )
      return undefined;

    return {
      origin: site.origin,
      hostname: site.hostname,
      fromEmail: CONTACT_FROM_EMAIL,
      resendKey: RESEND_API_KEY,
      siteKey: CONTACT_TURNSTILE_SITE_KEY,
      challengeSecret: CONTACT_TURNSTILE_SECRET_KEY,
      rateLimitUrl: redis.origin,
      rateLimitToken: UPSTASH_REDIS_REST_TOKEN,
    };
  } catch {
    return undefined;
  }
}
