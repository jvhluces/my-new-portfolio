"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";

export interface ContactLink {
  label: string;
  href: string;
}

interface ContactSectionProps {
  /** Address shown, copied and used as the recipient of the form's email. Set it in app/page.tsx. */
  email: string;
  /** GitHub, LinkedIn, CV, etc. Set them in app/page.tsx. */
  links: ReadonlyArray<ContactLink>;
}

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitStatus = "idle" | "sending" | "sent";
type CopyStatus = "idle" | "copied" | "failed";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_VALUES: FormValues = { name: "", email: "", message: "" };
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
const COPIED_RESET_MS = 2000;

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      return trimmed.length < 2 ? "Enter your name (at least 2 characters)." : undefined;
    case "email":
      return EMAIL_PATTERN.test(trimmed)
        ? undefined
        : "Enter a valid email, like name@example.com.";
    case "message":
      if (trimmed.length < MESSAGE_MIN) {
        return `Write at least ${MESSAGE_MIN} characters so I know how to help.`;
      }
      if (trimmed.length > MESSAGE_MAX) {
        return "Keep the message under 1,000 characters.";
      }
      return undefined;
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as Array<keyof FormValues>).forEach((field) => {
    const message = validateField(field, values[field]);
    if (message) errors[field] = message;
  });
  return errors;
}

export default function ContactSection({ email, links }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const later = (fn: () => void, ms: number): void => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const field = e.target.name as keyof FormValues;
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status === "sent") setStatus("idle");
    // Clear an error as soon as the field becomes valid.
    if (errors[field] && !validateField(field, value)) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const field = e.target.name as keyof FormValues;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, e.target.value) }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const nextErrors = validateAll(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setStatus("sending");
    const submitted = values;

    /*
     * This site has no backend, so a valid submission opens the visitor's email app with
     * the message pre-filled. To send from the site instead, replace the body of this
     * timeout with a fetch() to your own route handler (e.g. app/api/contact/route.ts).
     */
    later(() => {
      const subject = encodeURIComponent(`Portfolio message from ${submitted.name.trim()}`);
      const body = encodeURIComponent(
        `${submitted.message.trim()}\n\n— ${submitted.name.trim()} (${submitted.email.trim()})`,
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setValues(EMPTY_VALUES);
      setStatus("sent");
    }, 900);
  };

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    later(() => setCopyStatus("idle"), COPIED_RESET_MS);
  };

  const copyLabel =
    copyStatus === "copied" ? "Copied!" : copyStatus === "failed" ? "Copy failed" : "Copy email";

  const countClass =
    values.message.length > MESSAGE_MAX ? "field__count field__count--warn" : "field__count";

  return (
    <div className="contact">
      {/* Left: direct contact */}
      <div className="contact__panel">
        <h3>Say hello</h3>
        <p>
          Prefer email? Use the address below, or find me on the profiles listed here.
        </p>

        <div className="email-chip">
          <span className="email-chip__address">{email}</span>
          <button
            type="button"
            className={`btn btn--small ${copyStatus === "copied" ? "btn--ok" : ""}`}
            onClick={handleCopy}
          >
            {copyStatus === "copied" ? (
              <svg className="btn__check" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5 l4.5 4.5 L19 7.5" fill="none" />
              </svg>
            ) : null}
            {copyLabel}
          </button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {copyStatus === "copied" ? "Email address copied" : ""}
        </p>
        {copyStatus === "failed" ? (
          <p className="field__error">
            Couldn’t copy automatically. Select the address and copy it manually.
          </p>
        ) : null}

        <ul className="social-list">
          {links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  className="social-link"
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <span>{link.label}</span>
                  <span className="social-link__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: form */}
      <div className="contact__panel">
        <h3>Send a message</h3>

        {status === "sent" ? (
          <div className="banner" role="status">
            <svg className="banner__icon" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="23" />
              <path d="M15 27 l8 8 l15-16" />
            </svg>
            <div>
              <strong>Message ready to send</strong>
              <span>
                Your email app should have opened with everything filled in. If it
                didn’t, copy my address and write to me directly.
              </span>
            </div>
          </div>
        ) : null}

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            {errors.name ? (
              <p id="contact-name-error" className="field__error">{errors.name}</p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="contact-email">Your email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
            />
            {errors.email ? (
              <p id="contact-email-error" className="field__error">{errors.email}</p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
            />
            <div className="field__meta">
              {errors.message ? (
                <p id="contact-message-error" className="field__error">{errors.message}</p>
              ) : (
                <span />
              )}
              <span className={countClass}>
                {values.message.length}/{MESSAGE_MAX}
              </span>
            </div>
          </div>

          <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Sending…
              </>
            ) : (
              "Send message"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}