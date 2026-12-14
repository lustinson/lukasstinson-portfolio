import type { CreateEmailOptions } from "resend";
import {
  contactFieldLimits,
  getContactTopicLabel,
  isContactTopic,
  type ContactTopic,
} from "@/lib/contact-config";

export type ContactValidationField =
  | "name"
  | "email"
  | "organization"
  | "topic"
  | "message";

export interface ContactPayload {
  name: string;
  email: string;
  organization?: string;
  topic: ContactTopic;
  message: string;
}

export type ContactFieldErrors = Partial<Record<ContactValidationField, string>>;

export type ContactValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; fields: ContactFieldErrors; error: string };

const allowedContactKeys = new Set([
  "name",
  "email",
  "organization",
  "topic",
  "message",
  "website",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getTrimmedString(
  value: unknown,
): { value: string; valid: true } | { valid: false } {
  if (typeof value !== "string") return { valid: false };
  return { value: value.trim(), valid: true };
}

function addLengthError(
  errors: ContactFieldErrors,
  field: ContactValidationField,
  value: string,
  limit: number,
): void {
  if (value.length > limit) {
    errors[field] = `Must be ${limit} characters or fewer.`;
  }
}

export function isHoneypotFilled(value: unknown): boolean {
  if (!isRecord(value) || !Object.hasOwn(value, "website")) return false;
  return String(value.website ?? "").trim().length > 0;
}

export function validateContactPayload(value: unknown): ContactValidationResult {
  if (!isRecord(value)) {
    return {
      ok: false,
      error: "Please submit the contact form as a valid object.",
      fields: {},
    };
  }

  const unexpectedKeys = Object.keys(value).filter(
    (key) => !allowedContactKeys.has(key),
  );
  if (unexpectedKeys.length > 0) {
    return {
      ok: false,
      error: "The contact form contains unsupported fields.",
      fields: {},
    };
  }

  const errors: ContactFieldErrors = {};
  const name = getTrimmedString(value.name);
  const email = getTrimmedString(value.email);
  const organizationValue = value.organization;
  const organization =
    organizationValue === undefined || organizationValue === null
      ? { valid: true as const, value: "" }
      : getTrimmedString(organizationValue);
  const topicValue = value.topic;
  const message = getTrimmedString(value.message);

  if (!name.valid || name.value.length === 0) {
    errors.name = "Please enter your name.";
  } else {
    addLengthError(errors, "name", name.value, contactFieldLimits.name);
  }

  if (!email.valid || email.value.length === 0) {
    errors.email = "Please enter your email address.";
  } else {
    addLengthError(errors, "email", email.value, contactFieldLimits.email);
    if (
      email.value.length <= contactFieldLimits.email &&
      !emailPattern.test(email.value)
    ) {
      errors.email = "Please enter a valid email address.";
    }
  }

  if (!organization.valid) {
    errors.organization = "Please enter a valid organization.";
  } else {
    addLengthError(
      errors,
      "organization",
      organization.value,
      contactFieldLimits.organization,
    );
  }

  let topic: ContactTopic = "general";
  if (topicValue !== undefined && topicValue !== null && topicValue !== "") {
    if (!isContactTopic(topicValue)) {
      errors.topic = "Please choose one of the available topics.";
    } else {
      topic = topicValue;
    }
  }

  if (!message.valid || message.value.length === 0) {
    errors.message = "Please tell me a little about your inquiry.";
  } else {
    addLengthError(
      errors,
      "message",
      message.value,
      contactFieldLimits.message,
    );
  }

  if (Object.keys(errors).length > 0 || !name.valid || !email.valid) {
    return {
      ok: false,
      error: "Please correct the highlighted fields.",
      fields: errors,
    };
  }

  return {
    ok: true,
    data: {
      name: name.value,
      email: email.value,
      ...(organization.valid && organization.value
        ? { organization: organization.value }
        : {}),
      topic,
      message: message.valid ? message.value : "",
    },
  };
}

export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

function sanitizeEmailSubjectPart(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
}

export function createContactEmail(
  payload: ContactPayload,
  addresses: { from: string; to: string },
): CreateEmailOptions {
  const topicLabel = getContactTopicLabel(payload.topic);
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeTopic = escapeHtml(topicLabel);
  const safeOrganization = payload.organization
    ? escapeHtml(payload.organization)
    : "Not provided";
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br>");
  const organizationText = payload.organization ?? "Not provided";
  const subjectIdentity = sanitizeEmailSubjectPart(
    payload.organization ?? payload.name,
  );

  return {
    from: addresses.from,
    to: addresses.to,
    replyTo: payload.email,
    subject: `${topicLabel} - ${subjectIdentity}`,
    text: [
      "New inquiry",
      "",
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Organization: ${organizationText}`,
      `Topic: ${topicLabel}`,
      "",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #111827;">
        <h1 style="font-size: 24px; line-height: 1.25; margin-bottom: 24px;">New inquiry</h1>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr><td style="padding: 8px 0; font-weight: 700;">Name</td><td style="padding: 8px 0;">${safeName}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">Email</td><td style="padding: 8px 0;">${safeEmail}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">Organization</td><td style="padding: 8px 0;">${safeOrganization}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">Topic</td><td style="padding: 8px 0;">${safeTopic}</td></tr>
        </table>
        <div style="border-top: 1px solid #d4d4d8; padding-top: 20px; line-height: 1.6;">${safeMessage}</div>
      </div>
    `,
  };
}
