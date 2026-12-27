import { portfolio } from "@/data/portfolio";
import {
  contactBody,
  contactChallengeAction,
  contactSubject,
  validateContact,
} from "@/lib/contact";
import { getContactConfig } from "@/lib/contact-config";

const maximumBodySize = 12_288;
const windowSeconds = 600;
const maximumSubmissions = 10;
const challengeTokenLength = 2048;

function reply(message: string, status: number, retryAfter?: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (retryAfter !== undefined) headers.set("Retry-After", String(retryAfter));
  return Response.json(
    { message, ...(status === 200 && { accepted: true }) },
    { status, headers },
  );
}

async function readPayload(request: Request) {
  if (Number(request.headers.get("content-length")) > maximumBodySize)
    return null;
  const reader = request.body?.getReader();
  if (!reader) return null;

  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maximumBodySize) {
        void reader.cancel().catch(() => {});
        return null;
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks, length).toString("utf8"));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const config = getContactConfig();
  if (!config) {
    return reply(
      "Email drafts are available while online delivery is unconfigured.",
      503,
    );
  }
  if (request.headers.get("origin") !== config.origin) {
    return reply("Open the contact form on the portfolio site.", 403);
  }
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  ) {
    return reply("Please submit the portfolio contact form.", 415);
  }

  const payload = await readPayload(request);
  const { values, errors } = validateContact(payload);
  if (Object.keys(errors).length)
    return reply("Check the contact form fields and try again.", 400);

  const { token, requestId } = payload;
  if (
    typeof requestId !== "string" ||
    !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(requestId)
  ) {
    return reply("Please submit the portfolio contact form again.", 400);
  }
  if (
    typeof token !== "string" ||
    !token ||
    token.length > challengeTokenLength
  ) {
    return reply("Complete the security check and try again.", 422);
  }

  try {
    const verify = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: config.challengeSecret,
          response: token,
        }),
        signal: AbortSignal.timeout(3000),
        redirect: "error",
      },
    );
    if (!verify.ok)
      return reply(
        "The security check is unavailable. You can use an email draft.",
        503,
      );
    const challenge = await verify.json();
    if (
      challenge?.success !== true ||
      challenge.hostname !== config.hostname ||
      challenge.action !== contactChallengeAction
    )
      return reply("Complete the security check and try again.", 422);

    const seconds = Math.floor(Date.now() / 1000);
    const bucket = Math.floor(seconds / windowSeconds);
    const key = `portfolio-contact:${config.hostname}:${bucket}`;
    const limit = await fetch(`${config.rateLimitUrl}/multi-exec`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.rateLimitToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSeconds * 2],
      ]),
      signal: AbortSignal.timeout(2500),
      redirect: "error",
    });
    const counter = limit.ok ? await limit.json() : null;
    const submissions = Array.isArray(counter) ? counter[0]?.result : null;
    if (
      typeof submissions !== "number" ||
      !Number.isSafeInteger(submissions) ||
      submissions < 1 ||
      counter[1]?.result !== 1
    )
      return reply(
        "Online delivery is temporarily unavailable. You can use an email draft.",
        503,
      );
    if (submissions > maximumSubmissions) {
      return reply(
        "The contact form has reached its current limit. Try again shortly or use an email draft.",
        429,
        windowSeconds - (seconds % windowSeconds),
      );
    }

    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.resendKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": requestId,
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [portfolio.email],
        reply_to: values.email,
        subject: contactSubject,
        text: contactBody(values),
      }),
      signal: AbortSignal.timeout(4500),
      redirect: "error",
    });
    const email = delivery.ok ? await delivery.json() : null;
    if (!email?.id || typeof email.id !== "string") {
      return reply(
        "Delivery could not be confirmed. You can use an email draft.",
        502,
      );
    }
    return reply("Your message was accepted for delivery.", 200);
  } catch {
    return reply(
      "Delivery could not be confirmed. You can use an email draft.",
      503,
    );
  }
}
