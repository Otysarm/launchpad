import { hubspotConfigured, upsertHubspot } from "@/lib/integrations/hubspot";
import { mailchimpConfigured, subscribeMailchimp } from "@/lib/integrations/mailchimp";
import { rateLimited } from "@/lib/ratelimit";
import { validateWaitlist } from "@/lib/validate";

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return json({ error: "Too many attempts. Please try again in a few minutes." }, 429);

  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }

  const result = validateWaitlist(body);
  if (!result.ok) return json({ errors: result.errors }, 422);
  // Bots get a convincing success and nothing is stored.
  if (result.bot) return json({ ok: true, message: "You're on the list!" });

  const { data } = result;
  const tasks: Promise<{ name: string; ok: boolean; error?: string }>[] = [];
  const run = (name: string, p: Promise<{ ok: boolean; error?: string }>) =>
    tasks.push(p.then((r) => ({ name, ...r })).catch((e: Error) => ({ name, ok: false, error: e.message })));

  if (mailchimpConfigured()) run("mailchimp", subscribeMailchimp(data));
  if (hubspotConfigured()) run("hubspot", upsertHubspot(data));

  // Demo mode: nothing configured (local dev / portfolio demo). Succeeds so the UI can be shown working.
  if (tasks.length === 0) {
    console.warn("[waitlist] No Mailchimp/HubSpot keys set - demo mode, signup NOT stored:", data.email);
    return json({ ok: true, demo: true, message: "Demo mode: your signup was validated but not stored. Add API keys to go live." });
  }

  const outcomes = await Promise.all(tasks);
  outcomes.filter((o) => !o.ok).forEach((o) => console.error(`[waitlist] ${o.name} failed:`, o.error));
  // The lead is safe if at least one system captured it; only fail if every system failed.
  if (outcomes.every((o) => !o.ok)) return json({ error: "We couldn't save your signup right now. Please try again in a moment." }, 502);

  const confirm = mailchimpConfigured() && process.env.MAILCHIMP_DOUBLE_OPTIN !== "false";
  return json({ ok: true, message: confirm ? "Check your inbox and confirm your email to secure your spot." : "Thanks for joining - we'll be in touch soon." });
}
