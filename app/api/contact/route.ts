import { ipAddress } from "@vercel/functions";
import { Resend, type CreateEmailOptions } from "resend";
import { createContactEmail, isHoneypotFilled, validateContactPayload } from "@/lib/contact";
import {
  createContactRateLimiter,
  type ContactRateLimiter,
} from "@/lib/contact-rate-limit";
import { readContactRequestBody } from "@/lib/contact-request";

export const runtime = "nodejs";

interface ContactRouteDependencies {
  getClientIp: (request: Request) => string | undefined;
  getEmailAddresses: () => { from: string; to: string };
  rateLimiter: ContactRateLimiter;
  sendEmail: (email: CreateEmailOptions) => Promise<void>;
  logger: Pick<Console, "error">;
}

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  return Response.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...init.headers,
    },
  });
}

function getServerEmailConfiguration() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error("Contact email environment is not configured.");
  }

  return { apiKey, from, to };
}

export function createContactRouteHandler({
  getClientIp,
  getEmailAddresses,
  rateLimiter,
  sendEmail,
  logger,
}: ContactRouteDependencies) {
  return async function contactRouteHandler(request: Request) {
    try {
      const clientIp = getClientIp(request) ?? "local-development";
      const rateLimit = rateLimiter.check(clientIp);

      if (!rateLimit.allowed) {
        return jsonResponse(
          {
            ok: false,
            error: "Too many attempts. Please wait a moment and try again.",
          },
          {
            status: 429,
            headers: {
              "Retry-After": String(rateLimit.retryAfterSeconds),
              "RateLimit-Limit": String(rateLimit.limit),
              "RateLimit-Remaining": "0",
              "RateLimit-Reset": String(rateLimit.retryAfterSeconds),
            },
          },
        );
      }

      const contentType = request.headers.get("content-type") ?? "";
      if (!contentType.toLowerCase().startsWith("application/json")) {
        return jsonResponse(
          { ok: false, error: "Please submit JSON form data." },
          { status: 415 },
        );
      }

      const body = await readContactRequestBody(request);
      if (!body.ok) {
        return jsonResponse(
          { ok: false, error: body.error },
          { status: body.status },
        );
      }

      if (isHoneypotFilled(body.data)) {
        return jsonResponse({ ok: true });
      }

      const validation = validateContactPayload(body.data);
      if (!validation.ok) {
        return jsonResponse(
          {
            ok: false,
            error: validation.error,
            fields: validation.fields,
          },
          { status: 400 },
        );
      }

      const { from, to } = getEmailAddresses();
      const email = createContactEmail(validation.data, { from, to });

      await sendEmail(email);

      return jsonResponse({ ok: true });
    } catch (error) {
      logger.error("Contact form request failed.", {
        errorType: error instanceof Error ? error.name : typeof error,
      });
      return jsonResponse(
        {
          ok: false,
          error: "I couldn't send that inquiry. Please try email instead.",
        },
        { status: 500 },
      );
    }
  };
}

const rateLimiter = createContactRateLimiter();

export const POST = createContactRouteHandler({
  getClientIp: (request) => ipAddress(request),
  getEmailAddresses: () => {
    const { from, to } = getServerEmailConfiguration();
    return { from, to };
  },
  rateLimiter,
  sendEmail: async (email) => {
    const { apiKey } = getServerEmailConfiguration();
    const { error } = await new Resend(apiKey).emails.send(email);
    if (error) throw new Error("Resend rejected the contact email.");
  },
  logger: console,
});
