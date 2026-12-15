"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/data/content";
import { estimateServiceOptions } from "@/lib/estimateOptions";
import { site } from "@/data/site";
import { submitEstimate, type EstimateField } from "@/lib/estimate";
import { emailPattern, phonePattern } from "@/lib/formPatterns";
import Head from "./Head";
import Reveal from "./Reveal";


const FIELD_ERRORS: Record<EstimateField, string> = {
  name: "Please add your name.",
  phone: "Please add a 10-digit phone number.",
  email: "That email doesn't look right.",
  message: "Please write a short message.",
  consent: "Please tick the box so we can contact you.",
};

type Status = { kind: "idle" | "sending" | "sent" | "error"; fields?: EstimateField[] };

const input =
  "mt-2 block w-full rounded-[var(--bp-radius)] border border-[var(--bp-hairline)] bg-paper px-4 py-3.5 text-[1rem] text-ink placeholder:text-rebar/70 focus:border-red focus:outline-none aria-[invalid=true]:border-red";

/**
 * The contact form on its own: used in the page's Let's Talk section and in
 * the sheet that opens from the "Contact us" buttons.
 * idPrefix keeps error ids unique when both are in the page.
 */
export function EstimateForm({ idPrefix = "", headingId }: { idPrefix?: string; headingId?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const invalid = (field: EstimateField) => status.fields?.includes(field) ?? false;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const request = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      town: String(data.get("town") ?? ""),
      services: data.getAll("services").map(String),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "yes",
      website: String(data.get("website") ?? ""),
    };
    // Same checks as the server, so most mistakes show without a round trip.
    const fields: EstimateField[] = [];
    if (!request.name.trim()) fields.push("name");
    if (!phonePattern.test(request.phone.trim())) fields.push("phone");
    if (request.email.trim() && !emailPattern.test(request.email.trim())) fields.push("email");
    if (!request.message.trim()) fields.push("message");
    if (!request.consent) fields.push("consent");
    if (fields.length) {
      setStatus({ kind: "error", fields });
      form.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const result = await submitEstimate(request);
      if (result.ok) {
        setStatus({ kind: "sent" });
        form.reset();
      } else setStatus({ kind: "error", fields: result.error === "invalid" ? result.fields : undefined });
    } catch {
      setStatus({ kind: "error" });
    }
  };

  return (
    <>
    <h3 id={headingId} data-sheet-in className="display text-[clamp(1.8rem,2.6vw,2.75rem)] text-ink">{contact.formHeading}</h3>
    {status.kind === "sent" ? (
      <p role="status" className="mt-6 text-[1.125rem] leading-[1.5] text-ink">{contact.success}</p>
    ) : (
      <form noValidate onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-[0.9375rem] font-medium text-ink">
          Full name <span className="text-red">*</span>
          <input name="name" autoComplete="name" required aria-invalid={invalid("name")} aria-describedby={invalid("name") ? `${idPrefix}err-name` : undefined} className={input} />
          {invalid("name") && <span id={`${idPrefix}err-name`} className="mt-1 block text-[0.8125rem] text-red">{FIELD_ERRORS.name}</span>}
        </label>
        <label className="text-[0.9375rem] font-medium text-ink">
          Phone <span className="text-red">*</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={invalid("phone")} aria-describedby={invalid("phone") ? `${idPrefix}err-phone` : undefined} className={input} />
          {invalid("phone") && <span id={`${idPrefix}err-phone`} className="mt-1 block text-[0.8125rem] text-red">{FIELD_ERRORS.phone}</span>}
        </label>
        <label className="text-[0.9375rem] font-medium text-ink">
          Email <span className="font-normal text-rebar">(optional)</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={invalid("email")} aria-describedby={invalid("email") ? `${idPrefix}err-email` : undefined} className={input} />
          {invalid("email") && <span id={`${idPrefix}err-email`} className="mt-1 block text-[0.8125rem] text-red">{FIELD_ERRORS.email}</span>}
        </label>
        <label className="text-[0.9375rem] font-medium text-ink">
          Town or job address
          <input name="town" autoComplete="street-address" className={input} />
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-[0.9375rem] font-medium text-ink">What's it about? <span className="font-normal text-rebar">(optional)</span></legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {estimateServiceOptions.map((title) => (
              <label key={title} className="flex cursor-pointer items-center gap-3 rounded-[var(--bp-radius)] border border-[var(--bp-hairline)] bg-paper px-3 py-3 text-[0.9375rem] text-ink has-[:checked]:border-red">
                <input type="checkbox" name="services" value={title} className="h-4 w-4 accent-[var(--color-red)]" />
                {title}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="text-[0.9375rem] font-medium text-ink sm:col-span-2">
          Message <span className="text-red">*</span>
          <textarea name="message" rows={5} required aria-invalid={invalid("message")} aria-describedby={invalid("message") ? `${idPrefix}err-message` : undefined} className={`${input} resize-y`} />
          {invalid("message") && <span id={`${idPrefix}err-message`} className="mt-1 block text-[0.8125rem] text-red">{FIELD_ERRORS.message}</span>}
        </label>
        {/* Honeypot: hidden from people and assistive tech. */}
        <label aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label className="flex items-start gap-3 text-[0.9375rem] text-ink sm:col-span-2">
          <input type="checkbox" name="consent" value="yes" required aria-invalid={invalid("consent")} aria-describedby={invalid("consent") ? `${idPrefix}err-consent` : undefined} className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-red)]" />
          <span>
            {contact.consent}{" "}
            <span className="text-rebar">See our <a href={site.links.terms} className="underline underline-offset-2">Terms</a> and <a href={site.links.privacy} className="underline underline-offset-2">Privacy Policy</a>.</span>
            {invalid("consent") && <span id={`${idPrefix}err-consent`} className="mt-1 block text-[0.8125rem] text-red">{FIELD_ERRORS.consent}</span>}
          </span>
        </label>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button type="submit" disabled={status.kind === "sending"} className="btn-primary disabled:opacity-60">
            {status.kind === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" aria-live="polite" className="text-[0.9375rem] text-ink">
            {status.kind === "error" && !status.fields?.length ? contact.error : ""}
          </p>
        </div>
      </form>
    )}
    </>
  );
}

/** 10 — Let's Talk (contact lines + form on a bone sheet). */
export default function Contact() {
  return (
    <Reveal id="estimate" label="estimate-heading" className="mx-auto max-w-[1800px] px-[var(--bp-gut)] pt-[clamp(6rem,14vh,10rem)]">
      <Head id="estimate-heading" eyebrow={contact.eyebrow} heading={contact.heading} />
      <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div data-reveal>
          <p className="label-mono text-steel">Enquire</p>
          <ul className="mt-4">
            {contact.lines.map((line) => (
              <li key={line.label} className="border-t border-[var(--bp-hairline)]">
                <a href={line.href} className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                  <span className="display text-[clamp(1.8rem,3vw,3rem)] text-bone transition-colors group-hover:text-flare">{line.value}</span>
                  <span className="label-mono text-steel">{line.label}</span>
                </a>
              </li>
            ))}
            <li className="border-t border-[var(--bp-hairline)]">
              <a href={site.address.map} target="_blank" rel="noopener" className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                <span className="text-[clamp(1.05rem,1.4vw,1.3rem)] text-bone transition-colors group-hover:text-flare">
                  {site.address.street}, {site.address.city}, {site.address.region} {site.address.zip}
                </span>
                <span className="label-mono text-steel">Address</span>
              </a>
            </li>
          </ul>
        </div>

        <div data-reveal data-surface="light" className="on-bone rounded-[clamp(0.75rem,1.5vw,1.25rem)] bg-bone p-[clamp(1.25rem,3vw,3rem)]">
          <EstimateForm />
        </div>
      </div>
    </Reveal>
  );
}
