// Analytics: If any functionality in this file changes, update docs/analytics.md.
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { CustomSelect } from "@/components/custom-select";
import { iconLinkClass } from "@/components/ui";
import {
  contactFieldLimits,
  contactTopics,
  contactTopicSelectionEvent,
  isContactTopic,
  type ContactTopic,
} from "@/lib/contact-config";
import type { ContactFieldErrors } from "@/lib/contact";
import { capturePostHogEvent } from "@/lib/posthog-client";

const fieldClass =
  "mt-2 min-h-12 w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-base text-white outline-none transition placeholder:text-zinc-400 focus:border-accent-lime focus:bg-white/15 aria-[invalid=true]:border-accent-lime aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-accent-lime/35";

const labelClass = "text-sm font-semibold text-white";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getFieldErrors(value: unknown): ContactFieldErrors {
  if (!isRecord(value) || !isRecord(value.fields)) return {};

  const fields: ContactFieldErrors = {};
  for (const field of [
    "name",
    "email",
    "organization",
    "topic",
    "message",
  ] as const) {
    const message = value.fields[field];
    if (typeof message === "string") fields[field] = message;
  }
  return fields;
}

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-2 rounded-lg border border-accent-lime bg-accent-lime/15 px-3 py-2.5 text-sm font-semibold leading-snug text-white"
    >
      <span
        className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-lime text-xs font-bold text-foreground"
        aria-hidden="true"
      >
        !
      </span>
      <span>
        <span className="sr-only">Error: </span>
        {message}
      </span>
    </p>
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const hasStartedRef = useRef(false);
  const [topic, setTopic] = useState<ContactTopic>("general");
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  const trackFormStarted = () => {
    if (hasStartedRef.current) return;

    hasStartedRef.current = true;
    capturePostHogEvent("contact_form_started");
  };

  useEffect(() => {
    const selectTopic = (event: Event) => {
      const selectedTopic = (event as CustomEvent<unknown>).detail;
      if (!isContactTopic(selectedTopic)) return;

      setTopic(selectedTopic);
      capturePostHogEvent("contact_form_topic_selected", {
        topic: selectedTopic,
        source: "service_link",
      });
    };

    window.addEventListener(contactTopicSelectionEvent, selectTopic);
    return () =>
      window.removeEventListener(contactTopicSelectionEvent, selectTopic);
  }, []);

  const validateBrowserFields = (form: HTMLFormElement): boolean => {
    const errors: ContactFieldErrors = {};
    const fields = [
      {
        id: "contact-name",
        field: "name" as const,
        required: "Please enter your name.",
      },
      {
        id: "contact-email",
        field: "email" as const,
        required: "Please enter your email address.",
      },
      {
        id: "contact-message",
        field: "message" as const,
        required: "Please tell me a little about your inquiry.",
      },
    ];

    let firstInvalid: HTMLElement | null = null;
    for (const { id, field, required } of fields) {
      const control = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `#${id}`,
      );
      if (!control || control.validity.valid) continue;

      errors[field] = control.validity.valueMissing
        ? required
        : field === "email" && control.validity.typeMismatch
          ? "Please enter a valid email address."
          : "Please check this value.";
      firstInvalid ??= control;
    }

    if (!firstInvalid) return true;
    setFieldErrors(errors);
    setStatus({
      kind: "error",
      message: "Please correct the highlighted fields.",
    });
    firstInvalid.focus();
    return false;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;
    if (!validateBrowserFields(event.currentTarget)) return;

    submittingRef.current = true;
    setStatus({ kind: "submitting" });
    setFieldErrors({});

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      organization: String(form.get("organization") ?? ""),
      topic: String(form.get("topic") ?? "general"),
      message: String(form.get("message") ?? ""),
      website: String(form.get("website") ?? ""),
    };

    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      capturePostHogEvent("contact_form_submission", {
        outcome: "failure",
        status: 0,
      });
      setStatus({
        kind: "error",
        message:
          "The inquiry could not be sent. Please try again or email me directly.",
      });
      submittingRef.current = false;
      return;
    }

    let responseBody: unknown = null;
    try {
      responseBody = await response.json();
    } catch {
      responseBody = null;
    }

    capturePostHogEvent("contact_form_submission", {
      outcome: response.ok ? "success" : "failure",
      status: response.status,
    });

    if (response.ok) {
      formRef.current?.reset();
      setTopic("general");
      setFieldErrors({});
      setStatus({
        kind: "success",
        message: "Thanks. Your inquiry is on its way, and I'll get back to you.",
      });
      submittingRef.current = false;
      return;
    }

    const responseMessage =
      isRecord(responseBody) && typeof responseBody.error === "string"
        ? responseBody.error
        : "I couldn't send that inquiry. Please try again.";

    if (response.status === 400) {
      setFieldErrors(getFieldErrors(responseBody));
    }

    setStatus({ kind: "error", message: responseMessage });
    submittingRef.current = false;
  };

  const isSubmitting = status.kind === "submitting";

  return (
    <form
      ref={formRef}
      className="ph-no-capture relative grid gap-5"
      onFocusCapture={trackFormStarted}
      onPointerDownCapture={trackFormStarted}
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      noValidate
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="contact-name">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            className={fieldClass}
            type="text"
            autoComplete="name"
            maxLength={contactFieldLimits.name}
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          />
          <FieldError id="contact-name-error" message={fieldErrors.name} />
        </div>

        <div>
          <label className={labelClass} htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            className={fieldClass}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={contactFieldLimits.email}
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
          />
          <FieldError id="contact-email-error" message={fieldErrors.email} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-organization">
          Organization <span className="font-normal text-zinc-300">(optional)</span>
        </label>
        <input
          id="contact-organization"
          name="organization"
          className={fieldClass}
          type="text"
          autoComplete="organization"
          maxLength={contactFieldLimits.organization}
          aria-invalid={Boolean(fieldErrors.organization)}
          aria-describedby={
            fieldErrors.organization ? "contact-organization-error" : undefined
          }
        />
        <FieldError
          id="contact-organization-error"
          message={fieldErrors.organization}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-topic">
          Topic <span className="font-normal text-zinc-300">(optional)</span>
        </label>
        <CustomSelect
          id="contact-topic"
          name="topic"
          className="mt-2"
          appearance="dark"
          value={topic}
          options={contactTopics}
          onValueChange={(value) => {
            if (!isContactTopic(value)) return;

            if (value !== topic) {
              capturePostHogEvent("contact_form_topic_selected", {
                topic: value,
                source: "form",
              });
            }
            setTopic(value);
          }}
          invalid={Boolean(fieldErrors.topic)}
          ariaDescribedBy={fieldErrors.topic ? "contact-topic-error" : undefined}
        />
        <FieldError id="contact-topic-error" message={fieldErrors.topic} />
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-message">
          What can I help with?
        </label>
        <textarea
          id="contact-message"
          name="message"
          className={`${fieldClass} min-h-36 resize-y`}
          rows={5}
          maxLength={contactFieldLimits.message}
          required
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
        />
        <FieldError id="contact-message-error" message={fieldErrors.message} />
      </div>

      <div
        className={`min-h-6 text-sm font-semibold ${
          status.kind === "idle"
            ? "invisible"
            : status.kind === "error"
              ? "rounded-xl border-2 border-accent-lime bg-accent-lime px-4 py-3 text-foreground"
              : "text-white"
        }`}
        role={status.kind === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {status.kind === "idle"
          ? "Contact form status"
          : status.kind === "submitting"
            ? "Sending your inquiry..."
            : status.message}
      </div>

      <button
        className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-accent-lime bg-accent-lime px-6 text-sm font-semibold text-foreground transition duration-200 hover:-translate-y-0.5 hover:bg-accent-lime/80 disabled:cursor-wait disabled:opacity-70 sm:text-base"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send inquiry"}
        <ArrowRightIcon className={iconLinkClass} />
      </button>

      <p className="text-xs leading-relaxed text-zinc-300">
        Your details are used only to reply to this inquiry. They are not added
        to a mailing list.
      </p>
    </form>
  );
}
