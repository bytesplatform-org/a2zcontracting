"use server";

/**
 * The site's one form hook. Every estimate/contact form posts here.
 *
 * Delivery: POSTs the validated request as JSON to ESTIMATE_WEBHOOK_URL
 * (server-only env var, never shipped to the browser).
 * TODO(client): which CRM / inbox should estimate requests land in? Set
 * ESTIMATE_WEBHOOK_URL to that endpoint. Until it is set, development returns
 * success (stub) and production reports "unavailable" so the UI points people
 * to Call / Text instead of silently dropping a lead.
 */

import { emailPattern, phonePattern } from "@/lib/formPatterns";
import { serviceTitles } from "@/data/services";

export type EstimateRequest = {
  name: string;
  phone: string;
  /** Optional. */
  email: string;
  /** Town or job address. */
  town: string;
  /** Service titles from src/data/services.ts (checkboxes). */
  services: string[];
  message: string;
  consent: boolean;
  /** Honeypot: real visitors never fill this field. */
  website?: string;
};

export type EstimateField = "name" | "phone" | "email" | "message" | "consent";

export type EstimateResult =
  | { ok: true }
  | { ok: false; error: "invalid"; fields: EstimateField[] }
  | { ok: false; error: "unavailable" | "failed" };

const LIMITS = { name: 120, phone: 40, email: 200, town: 200, message: 4000 } as const;

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function submitEstimate(input: EstimateRequest): Promise<EstimateResult> {
  // Bots fill every field; pretend it worked and drop it.
  if (clean(input?.website, 200)) return { ok: true };

  const request = {
    name: clean(input?.name, LIMITS.name),
    phone: clean(input?.phone, LIMITS.phone),
    email: clean(input?.email, LIMITS.email),
    town: clean(input?.town, LIMITS.town),
    // Only known services; anything else is dropped.
    services: Array.isArray(input?.services) ? serviceTitles.filter((title) => input.services.includes(title)) : [],
    message: clean(input?.message, LIMITS.message),
  };

  const fields: EstimateField[] = [];
  if (!request.name) fields.push("name");
  if (!phonePattern.test(request.phone)) fields.push("phone");
  if (request.email && !emailPattern.test(request.email)) fields.push("email");
  if (!request.message) fields.push("message");
  if (input?.consent !== true) fields.push("consent");
  if (fields.length) return { ok: false, error: "invalid", fields };

  const endpoint = process.env.ESTIMATE_WEBHOOK_URL;
  if (!endpoint) {
    // Development: a stub that succeeds, so the form can be tried end to end.
    // Production without an endpoint reports "unavailable" (the form then
    // points to Call / Text) rather than dropping a lead with a fake success.
    if (process.env.NODE_ENV !== "production") {
      console.info("[submitEstimate] no ESTIMATE_WEBHOOK_URL set (dev stub)", request);
      return { ok: true };
    }
    return { ok: false, error: "unavailable" };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...request, source: "website", receivedAt: new Date().toISOString() }),
      cache: "no-store",
    });
    return response.ok ? { ok: true } : { ok: false, error: "failed" };
  } catch {
    return { ok: false, error: "failed" };
  }
}
