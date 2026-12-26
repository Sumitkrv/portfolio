"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const inputClassName =
  "min-h-11 w-full rounded-lg border border-input-line bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"copied" | "unavailable">();

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("unavailable");
    }
  }

  return (
    <>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={copy}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
      </Button>
      <span
        role="status"
        className={
          status ? "basis-full text-xs text-muted-foreground" : "sr-only"
        }
      >
        {status === "copied" && "Email address copied."}
        {status === "unavailable" &&
          "Select the email address to copy it manually."}
      </span>
    </>
  );
}

export function ContactForm({ email }: { email: string }) {
  const [draft, setDraft] = useState<{ href: string; body: string }>();
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [copying, setCopying] = useState(false);

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const replyTo = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name || !replyTo || !message) {
      setDraft(undefined);
      setStatus("");
      setError(
        "Enter your name, email, and a message before preparing the draft.",
      );
      return;
    }

    const subject = "Portfolio inquiry";
    const body = `${message}\n\n${name}\n${replyTo}`;
    setError("");
    setDraft({
      href: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      body,
    });
    setStatus(
      "Your draft is ready. Open your email app to send it, or copy the message.",
    );
  }

  async function copyDraft() {
    if (!draft) return;
    setCopying(true);
    setError("");
    try {
      await navigator.clipboard.writeText(draft.body);
      setStatus(
        "Message copied. Paste it into an email when you’re ready to send.",
      );
    } catch {
      setError(
        "Clipboard access is unavailable. Select and copy your message from the form.",
      );
    } finally {
      setCopying(false);
    }
  }

  return (
    <form
      method="post"
      onSubmit={prepareDraft}
      onChange={() => {
        setDraft(undefined);
        setStatus("");
        setError("");
      }}
      aria-label="Prepare a contact email"
      aria-describedby="contact-draft-help"
      className="min-w-0 rounded-xl border border-line bg-surface p-4 sm:p-6"
    >
      <p
        id="contact-draft-help"
        className="mb-4 text-sm leading-relaxed text-muted-foreground"
      >
        Prepare a draft to send from your email app.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-bold">
          Name
          <input
            className={inputClassName}
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
            maxLength={100}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          Email
          <input
            className={inputClassName}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            maxLength={254}
          />
        </label>
      </div>
      <label className="mt-4 grid gap-1.5 text-sm font-bold">
        Message
        <textarea
          className={`${inputClassName} min-h-27 resize-y`}
          name="message"
          required
          placeholder="What would you like to discuss?"
          maxLength={1500}
        />
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button type="submit">
          Prepare email <ArrowUpRight aria-hidden="true" />
        </Button>
        {draft && (
          <>
            <a
              href={draft.href}
              className="inline-flex min-h-11 items-center text-sm font-extrabold text-accent-strong underline underline-offset-4"
            >
              Open email app
            </a>
            <button
              type="button"
              disabled={copying}
              onClick={copyDraft}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline decoration-line-strong underline-offset-4"
            >
              <Copy aria-hidden="true" className="size-4" />
              {copying ? "Copying…" : "Copy message"}
            </button>
          </>
        )}
      </div>
      <p
        role="status"
        className={status ? "mt-3 text-sm text-muted-foreground" : "sr-only"}
      >
        {status}
      </p>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
