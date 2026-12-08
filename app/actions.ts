"use server";

/**
 * Form handlers.
 *
 * No mailing-list or CRM service is configured for this project, so these
 * actions validate input and then forward it to a webhook only if one is
 * provided via environment variables. Without one, they report honestly that
 * nothing was stored rather than pretending to succeed.
 *
 *   NEWSLETTER_WEBHOOK_URL – receives { email } as JSON
 *   ENQUIRY_WEBHOOK_URL    – receives the enquiry fields as JSON
 */

import { EMAIL_RE, ENQUIRY_TOPICS, type FormState } from "@/lib/forms";

async function forward(url: string, payload: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

export async function subscribeToNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    return { status: "error", message: "Please enter your email address.", fieldErrors: { email: "Required" } };
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return {
      status: "error",
      message: "That doesn't look like a valid email address.",
      fieldErrors: { email: "Invalid email" },
    };
  }

  const endpoint = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!endpoint) {
    return {
      status: "unconfigured",
      message:
        "Thank you — your address is valid, but this demonstration site isn't connected to a mailing-list service yet, so it has not been stored.",
    };
  }

  try {
    await forward(endpoint, { email, source: "artefact-website" });
    return { status: "success", message: "Thank you. Please check your inbox to confirm your subscription." };
  } catch {
    return { status: "error", message: "We couldn't reach our mailing-list service. Please try again later." };
  }
}

export async function sendEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const data = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    topic: String(formData.get("topic") ?? "").trim(),
    date: String(formData.get("date") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
    consent: formData.get("consent") === "on",
  };

  const fieldErrors: Record<string, string> = {};
  if (data.name.length < 2) fieldErrors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(data.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!(ENQUIRY_TOPICS as readonly string[]).includes(data.topic)) fieldErrors.topic = "Please choose a topic.";
  if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) fieldErrors.date = "Please choose a valid date.";
  if (data.message.length < 20) fieldErrors.message = "Please give us a little more detail (at least 20 characters).";
  if (data.message.length > 2000) fieldErrors.message = "Please keep your message under 2,000 characters.";
  if (!data.consent) fieldErrors.consent = "Please confirm we may use your details to reply.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) {
    return {
      status: "unconfigured",
      message:
        "Your enquiry is complete and valid, but this demonstration site has no enquiry inbox connected, so it has not been sent. Nothing has been stored.",
    };
  }

  try {
    await forward(endpoint, { ...data, source: "artefact-website" });
    return { status: "success", message: "Thank you — your enquiry has been sent. We aim to reply within three working days." };
  } catch {
    return { status: "error", message: "We couldn't send your enquiry just now. Please try again later." };
  }
}
