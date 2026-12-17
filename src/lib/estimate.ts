/**
 * The site's one form hook. Every contact form sends through here.
 *
 * Delivery: Web3Forms (https://web3forms.com). The browser posts the request
 * straight to their API, which emails it to the inbox the access key was
 * created for. The access key is public by design (it only lets someone send
 * to that one inbox), so it lives in the code; the free plan only accepts
 * submissions from a browser, which is why this isn't a server action.
 */

import { emailPattern, phonePattern } from "@/lib/formPatterns";
import { serviceTitles } from "@/data/services";
import { site } from "@/data/site";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "abf05b30-351b-428c-8414-3c4b80176a74";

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
  | { ok: false; error: "failed" };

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

  try {
    const response = await fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New enquiry from ${request.name} (${site.name} website)`,
        from_name: `${site.name} website`,
        name: request.name,
        phone: request.phone,
        // Web3Forms sets reply-to from "email", so answering the email reaches the customer.
        ...(request.email ? { email: request.email } : {}),
        town: request.town || "Not given",
        services: request.services.length ? request.services.join(", ") : "Not given",
        message: request.message,
      }),
    });
    const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
    return response.ok && result?.success ? { ok: true } : { ok: false, error: "failed" };
  } catch {
    return { ok: false, error: "failed" };
  }
}
