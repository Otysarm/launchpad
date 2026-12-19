import { createHash } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { upsertHubspot } from "@/lib/integrations/hubspot";
import { subscribeMailchimp } from "@/lib/integrations/mailchimp";
import { _resetRateLimit, rateLimited } from "@/lib/ratelimit";
import { validateWaitlist } from "@/lib/validate";

const input = { name: "Ada Lovelace", email: "ada@example.com", company: "Analytical", plan: "pro" as const };
const ok = (status = 200, body: unknown = {}) => Promise.resolve(new Response(JSON.stringify(body), { status }));

describe("validateWaitlist", () => {
  it("accepts a good signup and normalises it", () => {
    const r = validateWaitlist({ name: "  Ada ", email: "ADA@Example.com ", company: "", plan: "pro", elapsed: 9000 });
    expect(r).toEqual({ ok: true, bot: false, data: { name: "Ada", email: "ada@example.com", company: "", plan: "pro" } });
  });
  it("rejects bad input with per-field errors", () => {
    const r = validateWaitlist({ name: "", email: "nope" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "name"]);
  });
  it("ignores unknown plans and survives garbage bodies", () => {
    const r = validateWaitlist({ name: "A", email: "a@b.co", plan: "hacker", elapsed: 5000 });
    expect(r.ok && r.data.plan).toBeUndefined();
    expect(validateWaitlist(null).ok).toBe(false);
    expect(validateWaitlist("string").ok).toBe(false);
  });
  it("flags bots: honeypot filled or submitted too fast", () => {
    expect(validateWaitlist({ name: "A", email: "a@b.co", website: "http://spam", elapsed: 9000 })).toMatchObject({ ok: true, bot: true });
    expect(validateWaitlist({ name: "A", email: "a@b.co", elapsed: 200 })).toMatchObject({ ok: true, bot: true });
  });
});

describe("rateLimited", () => {
  beforeEach(_resetRateLimit);
  it("allows 5 attempts then blocks, per IP, and resets after the window", () => {
    const t = 1_000_000;
    for (let i = 0; i < 5; i++) expect(rateLimited("1.1.1.1", t)).toBe(false);
    expect(rateLimited("1.1.1.1", t)).toBe(true);
    expect(rateLimited("2.2.2.2", t)).toBe(false);
    expect(rateLimited("1.1.1.1", t + 11 * 60 * 1000)).toBe(false);
  });
});

describe("Mailchimp", () => {
  const env = { MAILCHIMP_API_KEY: "abc123-us21", MAILCHIMP_AUDIENCE_ID: "list42" };
  it("PUTs to the right data-centre URL with the md5 subscriber hash, pending status and tags", async () => {
    const f = vi.fn(() => ok());
    expect(await subscribeMailchimp(input, env, f as unknown as typeof fetch)).toEqual({ ok: true });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://us21.api.mailchimp.com/3.0/lists/list42/members/${createHash("md5").update("ada@example.com").digest("hex")}`);
    expect(init.method).toBe("PUT");
    expect((init.headers as Record<string, string>).Authorization).toBe(`Basic ${Buffer.from("anystring:abc123-us21").toString("base64")}`);
    const body = JSON.parse(init.body as string);
    expect(body).toMatchObject({ email_address: "ada@example.com", status_if_new: "pending", merge_fields: { FNAME: "Ada", LNAME: "Lovelace", COMPANY: "Analytical" }, tags: ["waitlist", "plan-pro"] });
  });
  it("can skip double opt-in and reports API errors", async () => {
    const f = vi.fn(() => ok(400, { title: "Invalid Resource", detail: "bad" }));
    const r = await subscribeMailchimp(input, { ...env, MAILCHIMP_DOUBLE_OPTIN: "false" }, f as unknown as typeof fetch);
    expect(JSON.parse((f.mock.calls[0] as unknown as [string, RequestInit])[1].body as string).status_if_new).toBe("subscribed");
    expect(r).toMatchObject({ ok: false, status: 400 });
  });
});

describe("HubSpot", () => {
  const env = { HUBSPOT_ACCESS_TOKEN: "pat-xyz", HUBSPOT_PLAN_PROPERTY: "waitlist_plan" };
  it("creates a lead contact with a bearer token", async () => {
    const f = vi.fn(() => ok(201));
    expect(await upsertHubspot(input, env, f as unknown as typeof fetch)).toEqual({ ok: true });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.hubapi.com/crm/v3/objects/contacts");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer pat-xyz");
    expect(JSON.parse(init.body as string).properties).toMatchObject({ email: "ada@example.com", firstname: "Ada", lastname: "Lovelace", company: "Analytical", lifecyclestage: "lead", waitlist_plan: "pro" });
  });
  it("on 409 (already exists) updates by email WITHOUT touching lifecyclestage", async () => {
    const f = vi.fn().mockImplementationOnce(() => ok(409, { message: "Contact already exists" })).mockImplementationOnce(() => ok(200));
    expect(await upsertHubspot(input, env, f as unknown as typeof fetch)).toEqual({ ok: true });
    const [url, init] = f.mock.calls[1] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.hubapi.com/crm/v3/objects/contacts/ada%40example.com?idProperty=email");
    expect(init.method).toBe("PATCH");
    expect(JSON.parse(init.body as string).properties).not.toHaveProperty("lifecyclestage");
  });
});

describe("POST /api/waitlist", () => {
  const post = async (body: unknown, ip = "9.9.9.9") => {
    const { POST } = await import("@/app/api/waitlist/route");
    return POST(new Request("http://x/api/waitlist", { method: "POST", headers: { "x-forwarded-for": ip }, body: JSON.stringify(body) }));
  };
  const good = { name: "Ada Lovelace", email: "ada@example.com", elapsed: 9000 };
  beforeEach(() => { _resetRateLimit(); vi.spyOn(console, "warn").mockImplementation(() => {}); vi.spyOn(console, "error").mockImplementation(() => {}); });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it("demo mode when no keys are configured", async () => {
    const r = await post(good);
    expect(r.status).toBe(200);
    expect(await r.json()).toMatchObject({ ok: true, demo: true });
  });
  it("422 with field errors for bad input", async () => {
    const r = await post({ name: "", email: "x" });
    expect(r.status).toBe(422);
    expect((await r.json()).errors).toHaveProperty("email");
  });
  it("silently 'succeeds' for bots without calling any API", async () => {
    vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "t");
    const f = vi.fn(); vi.stubGlobal("fetch", f);
    const r = await post({ ...good, website: "spam" });
    expect(r.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });
  it("still succeeds if one integration fails but the other captured the lead", async () => {
    vi.stubEnv("MAILCHIMP_API_KEY", "k-us1"); vi.stubEnv("MAILCHIMP_AUDIENCE_ID", "l"); vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "t");
    vi.stubGlobal("fetch", vi.fn((u: string) => (u.includes("mailchimp") ? ok(500) : ok(201))));
    expect((await post(good)).status).toBe(200);
  });
  it("502 only when every integration fails", async () => {
    vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "t");
    vi.stubGlobal("fetch", vi.fn(() => ok(500)));
    expect((await post(good)).status).toBe(502);
  });
  it("429 after too many attempts and 400 on malformed JSON", async () => {
    for (let i = 0; i < 5; i++) await post(good, "7.7.7.7");
    expect((await post(good, "7.7.7.7")).status).toBe(429);
    const { POST } = await import("@/app/api/waitlist/route");
    expect((await POST(new Request("http://x", { method: "POST", headers: { "x-forwarded-for": "8.8.8.8" }, body: "{oops" }))).status).toBe(400);
  });
});
