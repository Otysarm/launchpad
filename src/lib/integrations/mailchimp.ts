import { createHash } from "node:crypto";

import type { WaitlistInput } from "../validate";

export type IntegrationResult = { ok: true } | { ok: false; error: string; status?: number };
type Env = Record<string, string | undefined>;
type Fetch = typeof fetch;

export const mailchimpConfigured = (env: Env = process.env) => !!(env.MAILCHIMP_API_KEY && env.MAILCHIMP_AUDIENCE_ID);

/** Upsert a subscriber into a Mailchimp audience (idempotent: the same email twice never errors or duplicates). */
export async function subscribeMailchimp(input: WaitlistInput, env: Env = process.env, fetchImpl: Fetch = fetch): Promise<IntegrationResult> {
  const key = env.MAILCHIMP_API_KEY!;
  const dc = key.split("-").pop(); // API keys look like abc123...-us21; the suffix is the data centre
  if (!dc) return { ok: false, error: "MAILCHIMP_API_KEY is malformed (expected ...-usXX)" };

  const hash = createHash("md5").update(input.email.toLowerCase()).digest("hex");
  const [first, ...rest] = input.name.split(" ");
  const doubleOptIn = env.MAILCHIMP_DOUBLE_OPTIN !== "false"; // default: ask people to confirm by email

  const res = await fetchImpl(`https://${dc}.api.mailchimp.com/3.0/lists/${env.MAILCHIMP_AUDIENCE_ID}/members/${hash}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Basic ${Buffer.from(`anystring:${key}`).toString("base64")}` },
    body: JSON.stringify({
      email_address: input.email,
      status_if_new: doubleOptIn ? "pending" : "subscribed", // existing members keep their current status
      merge_fields: { FNAME: first, LNAME: rest.join(" "), ...(input.company ? { COMPANY: input.company } : {}) },
      tags: ["waitlist", ...(input.plan ? [`plan-${input.plan}`] : [])],
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (res.ok) return { ok: true };
  const detail = await res.json().catch(() => ({}) as { detail?: string; title?: string });
  return { ok: false, status: res.status, error: `Mailchimp ${res.status}: ${detail.title ?? ""} ${detail.detail ?? ""}`.trim() };
}
