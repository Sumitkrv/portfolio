"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { contactChallengeAction } from "@/lib/contact";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          action: string;
          size: "compact";
          theme: "auto";
          appearance: "interaction-only";
          "response-field": boolean;
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback": () => void;
        },
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}

export function ContactChallenge({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (token: string | undefined) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const turnstile = window.turnstile;
    const element = container.current;
    if (!loaded || !turnstile || !element) return;

    try {
      const widget = turnstile.render(element, {
        sitekey: siteKey,
        action: contactChallengeAction,
        size: "compact",
        theme: "auto",
        appearance: "interaction-only",
        "response-field": false,
        callback: (token) => {
          setFailed(false);
          onToken(token);
        },
        "expired-callback": () => onToken(undefined),
        "error-callback": () => {
          onToken(undefined);
          setFailed(true);
        },
      });
      return () => turnstile.remove(widget);
    } catch {
      const timer = window.setTimeout(() => setFailed(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, [loaded, onToken, siteKey]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => {
          if (window.turnstile) setLoaded(true);
          else setFailed(true);
        }}
        onError={() => setFailed(true)}
      />
      <div ref={container} />
      {failed && (
        <p role="status" className="mt-2 text-sm text-destructive">
          The security check couldn’t load. You can switch to an email draft.
        </p>
      )}
    </>
  );
}
