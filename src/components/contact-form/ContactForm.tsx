"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../button/Button";
import { TextArea } from "../text-area/TextArea";
import { TextField } from "../text-field/TextField";
import type { ContactMessage } from "@/lib/sendMessage";

export type ContactFormStatus = "idle" | "sending" | "failed" | "sent";

export type ContactFormProps = {
  /** Sends the message. Must throw when the message was not delivered. */
  onSend: (data: ContactMessage) => Promise<void>;
  /** Email shown in the "sending failed" message, so the visitor can still reach you. */
  fallbackEmail?: string;
  /** Starting state. Only for Storybook: on the site the form starts empty. */
  initialStatus?: ContactFormStatus;
  /** Starting field errors. Only for Storybook. */
  initialErrors?: Partial<Record<keyof ContactMessage, string>>;
  className?: string;
};

type Errors = Partial<Record<keyof ContactMessage, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Longest message the form accepts, in characters. */
export const MESSAGE_MAX = 1000;

function validate(data: ContactMessage): Errors {
  const errors: Errors = {};
  if (!data.name) errors.name = "Enter your name";
  if (!data.email) errors.email = "Enter your email";
  else if (!EMAIL.test(data.email)) errors.email = "Enter an email like name@example.com";
  if (!data.message) errors.message = "Write a message";
  else if (data.message.length > MESSAGE_MAX) errors.message = "Message must be 1,000 characters or fewer";
  return errors;
}

const fieldOrder: (keyof ContactMessage)[] = ["name", "email", "message"];

/**
 * Contact form: name, email and message, with field errors,
 * a "sending failed" message and a "sent" panel that replaces the form.
 */
export function ContactForm({
  onSend,
  fallbackEmail = "nataliiasoichuk@gmail.com",
  initialStatus = "idle",
  initialErrors = {},
  className = "",
}: ContactFormProps) {
  const [status, setStatus] = useState<ContactFormStatus>(initialStatus);
  const [errors, setErrors] = useState<Errors>(initialErrors);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const failRef = useRef<HTMLParagraphElement>(null);
  // Set after a send, so focus moves to the result only then (not when Storybook opens a state).
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    if (status === "sent") doneRef.current?.focus();
    if (status === "failed") failRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = new FormData(form);
    // Hidden field that people never fill: a filled one means a spam bot.
    if (raw.get("company")) return;
    const data: ContactMessage = {
      name: String(raw.get("name") ?? "").trim(),
      email: String(raw.get("email") ?? "").trim(),
      message: String(raw.get("message") ?? "").trim(),
    };
    const found = validate(data);
    setErrors(found);
    const first = fieldOrder.find((key) => found[key]);
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    moveFocus.current = true;
    try {
      await onSend(data);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className={`flex flex-col gap-3 rounded-card bg-surface p-8 ${className}`}>
        <h3 ref={doneRef} tabIndex={-1} className="font-display text-card-title text-ink outline-none">
          ✓ Thank you, your message is sent
        </h3>
        <p className="font-body text-body text-ink">I’ll reply within two working days to the email you left.</p>
        <button
          type="button"
          onClick={() => {
            setErrors({});
            setStatus("idle");
          }}
          className="mt-3 self-start font-body text-button text-ink underline underline-offset-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className={`flex flex-col gap-6 ${className}`}>
      <p data-reveal="item" className="font-body text-caption text-ink-muted">* Required fields</p>
      <div data-reveal="item" className="grid gap-6 lg:grid-cols-2">
        <TextField label="Name" name="name" autoComplete="name" placeholder="Your name" required error={errors.name} />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          required
          error={errors.email}
        />
      </div>
      <div data-reveal="item">
        <TextArea
          label="Message"
          name="message"
          placeholder="Tell me about the role or project"
          required
          error={errors.message}
        />
      </div>
      <div className="sr-only" aria-hidden>
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === "failed" ? (
        <p
          ref={failRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-2 font-body text-caption text-danger outline-none"
        >
          <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-4 shrink-0">
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 4.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.9" fill="currentColor" />
          </svg>
          <span>
            Your message wasn’t sent. Try again, or write to{" "}
            <a href={`mailto:${fallbackEmail}`} className="underline underline-offset-4">
              {fallbackEmail}
            </a>
            .
          </span>
        </p>
      ) : null}
      <div data-reveal="item" className="flex flex-col gap-3">
        <Button type="submit" arrow disabled={sending} className="w-full sm:w-auto sm:self-start">
          {sending ? "Sending…" : status === "failed" ? "Try again" : "Get in touch"}
        </Button>
        <p className="font-body text-caption text-ink-muted">I’ll reply within two working days.</p>
      </div>
    </form>
  );
}
