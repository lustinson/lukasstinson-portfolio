// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import type { CreateEmailOptions } from "resend";
import { createContactRouteHandler } from "@/app/api/contact/route";
import {
  contactFieldLimits,
  contactRequestLimitBytes,
  contactTopics,
} from "@/lib/contact-config";
import {
  createContactEmail,
  escapeHtml,
  isHoneypotFilled,
  validateContactPayload,
} from "@/lib/contact";
import { createContactRateLimiter } from "@/lib/contact-rate-limit";
import { readContactRequestBody } from "@/lib/contact-request";

const validPayload = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  organization: "Analytical Engines",
  topic: "automation",
  message: "I need help connecting two internal tools.",
};

test("provides consulting and ongoing support titles as email topics", () => {
  assert.deepEqual(
    contactTopics.map(({ label }) => label),
    [
      "General inquiry",
      "Business automation",
      "Data and analytics",
      "Custom software",
      "Practical AI",
      "Ongoing support",
    ],
  );
});

test("accepts ongoing support as a contact topic", () => {
  const result = validateContactPayload({
    ...validPayload,
    topic: "support",
  });

  assert.equal(result.ok, true);
  if (!result.ok) return;
  const email = createContactEmail(result.data, {
    from: "contact@lukasstinson.com",
    to: "owner@example.com",
  });
  assert.equal(email.subject, "Ongoing support - Analytical Engines");
});

function createJsonRequest(
  value: unknown,
  headers: HeadersInit = {},
): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(value),
  });
}

function createStreamingRequest(
  chunks: Uint8Array[],
  headers: HeadersInit = { "Content-Type": "application/json" },
): Request {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(chunk);
      controller.close();
    },
  });

  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers,
    body: stream,
    duplex: "half",
  } as RequestInit & { duplex: "half" });
}

function createTestHandler({
  sendEmail = async () => {},
  getClientIp = () => "203.0.113.10",
}: {
  sendEmail?: (email: CreateEmailOptions) => Promise<void>;
  getClientIp?: (request: Request) => string | undefined;
} = {}) {
  const errors: unknown[][] = [];
  const rateLimiter = createContactRateLimiter();
  const handler = createContactRouteHandler({
    getClientIp,
    getEmailAddresses: () => ({
      from: "contact@lukasstinson.com",
      to: "owner@example.com",
    }),
    rateLimiter,
    sendEmail,
    logger: {
      error: (...values: unknown[]) => errors.push(values),
    },
  });

  return { handler, rateLimiter, errors };
}

test("validates and normalizes required and optional contact fields", () => {
  const result = validateContactPayload({
    ...validPayload,
    name: "  Ada Lovelace  ",
    organization: "  Analytical Engines  ",
    topic: "",
  });

  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.data.name, "Ada Lovelace");
  assert.equal(result.data.organization, "Analytical Engines");
  assert.equal(result.data.topic, "general");
});

test("rejects invalid email, topics, extra fields, and overlong values", () => {
  const invalid = validateContactPayload({
    ...validPayload,
    email: "not-an-email",
    topic: "unknown",
    extra: "not accepted",
  });
  assert.equal(invalid.ok, false);
  assert.match(invalid.error, /unsupported/i);

  const invalidFields = validateContactPayload({
    ...validPayload,
    email: "not-an-email",
    topic: "unknown",
    message: "m".repeat(contactFieldLimits.message + 1),
  });
  assert.equal(invalidFields.ok, false);
  if (invalidFields.ok) return;
  assert.ok(invalidFields.fields.email);
  assert.ok(invalidFields.fields.topic);
  assert.ok(invalidFields.fields.message);
});

test("accepts exact field limits and rejects one character beyond", () => {
  const atLimit = validateContactPayload({
    ...validPayload,
    name: "n".repeat(contactFieldLimits.name),
    organization: "o".repeat(contactFieldLimits.organization),
    message: "m".repeat(contactFieldLimits.message),
  });
  assert.equal(atLimit.ok, true);

  const overLimit = validateContactPayload({
    ...validPayload,
    name: "n".repeat(contactFieldLimits.name + 1),
  });
  assert.equal(overLimit.ok, false);
});

test("detects only a filled honeypot value", () => {
  assert.equal(isHoneypotFilled({ ...validPayload, website: "" }), false);
  assert.equal(isHoneypotFilled({ ...validPayload, website: "   " }), false);
  assert.equal(isHoneypotFilled({ ...validPayload, website: "spam.example" }), true);
});

test("escapes visitor values and builds a safe sender subject", () => {
  assert.equal(
    escapeHtml(`<a href="x">& 'quoted'</a>`),
    "&lt;a href=&quot;x&quot;&gt;&amp; &#39;quoted&#39;&lt;/a&gt;",
  );

  const validation = validateContactPayload({
    ...validPayload,
    name: '<script>alert("name")</script>',
    organization: "<img onerror=alert(1)>",
    message: "<b>Hello</b>\n& goodbye",
  });
  assert.equal(validation.ok, true);
  if (!validation.ok) return;

  const email = createContactEmail(validation.data, {
    from: "contact@lukasstinson.com",
    to: "owner@example.com",
  });
  assert.equal(email.subject, "Business automation - <img onerror=alert(1)>");
  assert.equal(email.replyTo, validPayload.email);
  assert.equal(email.text?.startsWith("New inquiry\n"), true);
  assert.equal(email.html?.includes(">New inquiry</h1>"), true);
  assert.equal(email.html?.includes("<script>"), false);
  assert.equal(email.html?.includes("&lt;script&gt;"), true);
  assert.equal(email.html?.includes("<img"), false);
  assert.equal(email.html?.includes("<br>"), true);
});

test("uses the visitor name in the subject when organization is omitted", () => {
  const validation = validateContactPayload({
    ...validPayload,
    name: "Ada\nLovelace",
    organization: undefined,
  });
  assert.equal(validation.ok, true);
  if (!validation.ok) return;

  const email = createContactEmail(validation.data, {
    from: "contact@lukasstinson.com",
    to: "owner@example.com",
  });
  assert.equal(email.subject, "Business automation - Ada Lovelace");
});

test("enforces the 8 KB limit while streaming without Content-Length", async () => {
  const oversized = new Uint8Array(contactRequestLimitBytes + 1).fill(65);
  const request = createStreamingRequest([
    oversized.subarray(0, 4_000),
    oversized.subarray(4_000),
  ]);

  assert.equal(request.headers.has("content-length"), false);
  const result = await readContactRequestBody(request);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 413);
});

test("rejects invalid streamed JSON without consuming more data", async () => {
  const request = createStreamingRequest([
    new TextEncoder().encode('{"name":'),
  ]);
  const result = await readContactRequestBody(request);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 400);
});

test("limits the same IP before validation and keeps separate IP counts", async () => {
  const requests: Array<string | undefined> = [
    "203.0.113.1",
    "203.0.113.1",
    "203.0.113.1",
    "203.0.113.1",
    "203.0.113.1",
    "203.0.113.2",
  ];
  const { handler } = createTestHandler({
    getClientIp: () => requests.shift(),
  });

  const responses: Response[] = [];
  for (let index = 0; index < 5; index += 1) {
    responses.push(
      await handler(
        new Request("http://localhost/api/contact", {
          method: "POST",
          body: "malformed",
          headers: { "Content-Type": "text/plain" },
        }),
      ),
    );
  }

  assert.deepEqual(
    responses.slice(0, 4).map((response) => response.status),
    [415, 415, 415, 415],
  );
  assert.equal(responses[4].status, 429);
  assert.ok(Number(responses[4].headers.get("Retry-After")) >= 1);

  const otherIpResponse = await handler(createJsonRequest(validPayload));
  assert.equal(otherIpResponse.status, 200);
});

test("allows the limiter bucket to reset", () => {
  const limiter = createContactRateLimiter({
    maxRequests: 4,
    windowMs: 1_000,
  });

  for (let request = 0; request < 4; request += 1) {
    assert.equal(limiter.check("203.0.113.1", 1_000).allowed, true);
  }
  assert.equal(limiter.check("203.0.113.1", 1_000).allowed, false);
  assert.equal(limiter.check("203.0.113.1", 2_000).allowed, true);
});

test("returns a success-shaped honeypot response without delivery", async () => {
  let deliveryCount = 0;
  const { handler } = createTestHandler({
    sendEmail: async () => {
      deliveryCount += 1;
    },
  });

  const response = await handler(
    createJsonRequest({ ...validPayload, website: "spam.example" }),
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(deliveryCount, 0);
});

test("delivers validated email and returns a generic provider failure", async () => {
  const sent: CreateEmailOptions[] = [];
  const success = createTestHandler({
    sendEmail: async (email) => {
      sent.push(email);
    },
  });
  const response = await success.handler(createJsonRequest(validPayload));
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].replyTo, validPayload.email);

  const failure = createTestHandler({
    sendEmail: async () => {
      throw new Error("provider secret detail");
    },
  });
  const failedResponse = await failure.handler(
    createJsonRequest({ ...validPayload }),
  );
  const body = await failedResponse.json();
  assert.equal(failedResponse.status, 500);
  assert.equal(body.error, "I couldn't send that inquiry. Please try email instead.");
  assert.equal(JSON.stringify(body).includes("provider secret detail"), false);
});

test("marks the contact form for exclusion from PostHog capture", async () => {
  const source = await readFile(
    new URL("../components/contact-form.tsx", import.meta.url),
    "utf8",
  );
  assert.match(source, /className="ph-no-capture /);
  assert.match(source, /capturePostHogEvent\("contact_form_started"\)/);
  assert.match(
    source,
    /capturePostHogEvent\("contact_form_topic_selected"/,
  );
  assert.match(source, /source: "service_link"/);
  assert.match(source, /source: "form"/);
  assert.doesNotMatch(source, /name: payload\./);
  assert.doesNotMatch(source, /email: payload\./);
  assert.doesNotMatch(source, /topic: payload\./);
  assert.doesNotMatch(source, /message: payload\./);
});
