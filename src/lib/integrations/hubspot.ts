import type { WaitlistInput } from "../validate";
import type { IntegrationResult } from "./mailchimp";

type Env = Record<string, string | undefined>;
type Fetch = typeof fetch;
const BASE = "https://api.hubapi.com/crm/v3/objects/contacts";

export const hubspotConfigured = (env: Env = process.env) => !!env.HUBSPOT_ACCESS_TOKEN;

/** Create the contact in HubSpot, or update it if the email already exists. Uses a Private App token. */
export async function upsertHubspot(input: WaitlistInput, env: Env = process.env, fetchImpl: Fetch = fetch): Promise<IntegrationResult> {
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${env.HUBSPOT_ACCESS_TOKEN}` };
  const [firstname, ...rest] = input.name.split(" ");
  const common: Record<string, string> = {
    firstname, ...(rest.length ? { lastname: rest.join(" ") } : {}), ...(input.company ? { company: input.company } : {}),
    // Optional custom contact property (create it in HubSpot first), e.g. HUBSPOT_PLAN_PROPERTY=waitlist_plan
    ...(env.HUBSPOT_PLAN_PROPERTY && input.plan ? { [env.HUBSPOT_PLAN_PROPERTY]: input.plan } : {}),
  };

  const create = await fetchImpl(BASE, {
    method: "POST", headers, signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ properties: { email: input.email, lifecyclestage: "lead", ...common } }),
  });
  if (create.ok) return { ok: true };

  if (create.status === 409) {
    // Already a contact: update by email. (lifecyclestage is deliberately not sent - HubSpot refuses to move it backwards.)
    const upd = await fetchImpl(`${BASE}/${encodeURIComponent(input.email)}?idProperty=email`, {
      method: "PATCH", headers, signal: AbortSignal.timeout(8000), body: JSON.stringify({ properties: common }),
    });
    return upd.ok ? { ok: true } : { ok: false, status: upd.status, error: `HubSpot update ${upd.status}` };
  }
  const detail = await create.json().catch(() => ({}) as { message?: string });
  return { ok: false, status: create.status, error: `HubSpot ${create.status}: ${detail.message ?? ""}`.trim() };
}
