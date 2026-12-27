"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  contactBody,
  contactLimits,
  contactSubject,
  validateContact,
  type ContactErrors,
} from "@/lib/contact";

const subscribe = () => () => {};
const ContactChallenge = dynamic(
  () =>
    import("@/components/sections/contact-challenge").then(
      (module) => module.ContactChallenge,
    ),
  { ssr: false },
);
const inputClassName =
  "min-h-11 w-full rounded-control border border-input-line bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground aria-invalid:border-destructive";

const addressFields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name" },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
  },
] as const;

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
        variant="ghost"
        aria-label="Copy email address"
        className="shrink-0 px-2.5 text-accent-strong"
        onClick={copy}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
        Copy <span className="sr-only">email address</span>
      </Button>
      <p
        role="status"
        className={
          status ? "mt-1 basis-full text-xs text-muted-foreground" : "sr-only"
        }
      >
        {status === "copied" && "Email address copied."}
        {status === "unavailable" &&
          "Select the email address to copy it manually."}
      </p>
    </>
  );
}

export function ContactForm({
  email,
  siteKey,
}: {
  email: string;
  siteKey?: string;
}) {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [useDraft, setUseDraft] = useState(!siteKey);
  const [interacted, setInteracted] = useState(false);
  const [draft, setDraft] = useState<{ href: string; body: string }>();
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [copying, setCopying] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const [sending, setSending] = useState(false);
  const [token, setToken] = useState<string>();
  const [challengeVersion, setChallengeVersion] = useState(0);
  const requestId = useRef<string | undefined>(undefined);
  const draftVersion = useRef(0);
  const inFlight = useRef(false);

  function clearFeedback() {
    draftVersion.current++;
    setDraft(undefined);
    setStatus("");
    setError("");
    setManualCopy(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    clearFeedback();
    const { values, errors } = validateContact(
      Object.fromEntries(new FormData(form)),
    );
    setFieldErrors(errors);

    const invalid = Object.keys(errors)[0];
    if (invalid) {
      const field = form.elements.namedItem(invalid);
      if (field instanceof HTMLElement) field.focus();
      setError(
        useDraft
          ? "Check the highlighted fields before preparing your draft."
          : "Check the highlighted fields before sending.",
      );
      return;
    }

    if (useDraft) {
      const body = contactBody(values);
      const mailtoBody = body.replace(/\r\n|\r|\n/g, "\r\n").toWellFormed();
      setDraft({
        href: `mailto:${email}?subject=${encodeURIComponent(contactSubject)}&body=${encodeURIComponent(mailtoBody)}`,
        body,
      });
      setStatus(
        "Draft prepared. Open your email app to send it, or copy the text.",
      );
      return;
    }

    setInteracted(true);
    if (!token) {
      setError("Complete the security check, then select Send message again.");
      return;
    }

    inFlight.current = true;
    setSending(true);
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          token,
          requestId: requestId.current,
        }),
        signal: AbortSignal.timeout(13000),
      });
      const result = await response.json();
      if (!response.ok || result?.accepted !== true) {
        setError(
          !response.ok && typeof result?.message === "string"
            ? result.message
            : "Delivery could not be confirmed. You can use an email draft.",
        );
        return;
      }
      form.reset();
      requestId.current = undefined;
      setStatus("Your message was accepted for delivery.");
    } catch {
      setError("Delivery could not be confirmed. You can use an email draft.");
    } finally {
      inFlight.current = false;
      setSending(false);
      setToken(undefined);
      setChallengeVersion((version) => version + 1);
    }
  }

  async function copyDraft() {
    if (!draft) return;
    const version = draftVersion.current;
    setCopying(true);
    setError("");
    try {
      await navigator.clipboard.writeText(draft.body);
      if (version === draftVersion.current) {
        setManualCopy(false);
        setStatus("Message copied. Paste it into an email to send it.");
      }
    } catch {
      if (version === draftVersion.current) {
        setManualCopy(true);
        setError(
          "Clipboard access is unavailable. Select the prepared text below to copy it.",
        );
      }
    } finally {
      setCopying(false);
    }
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={submit}
      onChange={(event) => {
        const target = event.target;
        if (
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement
        ) {
          setFieldErrors((current) => ({
            ...current,
            [target.name]: undefined,
          }));
          setInteracted(true);
          requestId.current = undefined;
          clearFeedback();
        }
      }}
      aria-labelledby="contact-form-heading"
      aria-describedby="contact-draft-help"
      className="min-w-0 rounded-panel border border-line bg-surface p-4 sm:p-6"
    >
      <div className="mb-4">
        <h3
          id="contact-form-heading"
          className="text-xl font-extrabold tracking-tight"
        >
          {useDraft ? "Write an email draft" : "Send a message"}
        </h3>
        <p
          id="contact-draft-help"
          className="mt-1.5 text-sm leading-relaxed text-muted-foreground"
        >
          {useDraft
            ? "This form prepares the text. Your email app sends the message."
            : "Submit your message here, or switch to a draft for your email app."}
        </p>
      </div>
      <fieldset disabled={sending}>
        <legend className="sr-only">Contact details and message</legend>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {addressFields.map(({ name, label, type, placeholder }) => (
            <div key={name}>
              <label
                htmlFor={`contact-${name}`}
                className="mb-1.5 block text-sm font-bold"
              >
                {label}
              </label>
              <input
                className={inputClassName}
                id={`contact-${name}`}
                name={name}
                type={type}
                autoComplete={name}
                required
                placeholder={placeholder}
                maxLength={contactLimits[name]}
                aria-invalid={fieldErrors[name] ? true : undefined}
                aria-describedby={
                  fieldErrors[name] ? `contact-${name}-error` : undefined
                }
              />
              {fieldErrors[name] && (
                <p
                  id={`contact-${name}-error`}
                  className="mt-1 text-xs font-semibold text-destructive"
                >
                  {fieldErrors[name]}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3.5">
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-bold"
          >
            Message
          </label>
          <textarea
            className={cn(inputClassName, "min-h-26 resize-y")}
            id="contact-message"
            name="message"
            required
            placeholder="What would you like to discuss?"
            maxLength={contactLimits.message}
            aria-invalid={fieldErrors.message ? true : undefined}
            aria-describedby={
              fieldErrors.message ? "contact-message-error" : undefined
            }
          />
          {fieldErrors.message && (
            <p
              id="contact-message-error"
              className="mt-1 text-xs font-semibold text-destructive"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>
      </fieldset>
      {!useDraft && siteKey && interacted && (
        <ContactChallenge
          key={challengeVersion}
          siteKey={siteKey}
          onToken={setToken}
        />
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <Button type="submit" disabled={!hydrated || sending}>
          <Mail aria-hidden="true" />
          {sending
            ? "Sending…"
            : useDraft
              ? "Prepare email draft"
              : "Send message"}
        </Button>
        {siteKey && (
          <Button
            type="button"
            variant="ghost"
            disabled={sending}
            onClick={() => {
              clearFeedback();
              setToken(undefined);
              setUseDraft(!useDraft);
            }}
          >
            {useDraft ? "Use online delivery" : "Use an email draft"}
          </Button>
        )}
      </div>
      {draft && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <Button asChild variant="outline">
            <a href={draft.href}>
              Open email app <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={copying}
            onClick={copyDraft}
          >
            <Copy aria-hidden="true" />
            {copying ? "Copying…" : "Copy message"}
          </Button>
        </div>
      )}
      <p
        role="status"
        className={status ? "mt-3 text-sm text-muted-foreground" : "sr-only"}
      >
        {status}
      </p>
      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
      {manualCopy && draft && (
        <textarea
          aria-label="Prepared email text"
          className={cn(inputClassName, "mt-3 min-h-24")}
          value={draft.body}
          readOnly
        />
      )}
    </form>
  );
}
