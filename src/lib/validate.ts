export const PLAN_IDS = ["starter", "pro", "enterprise"] as const;

export type WaitlistInput = { name: string; email: string; company: string; plan?: (typeof PLAN_IDS)[number] };
export type Errors = Partial<Record<"name" | "email" | "company" | "form", string>>;
export type Result =
  | { ok: true; data: WaitlistInput; bot: boolean }
  | { ok: false; errors: Errors };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Server-side validation. Never trust the browser. `bot` flags honeypot / too-fast submissions. */
export function validateWaitlist(body: unknown): Result {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const name = str(b.name), email = str(b.email).toLowerCase(), company = str(b.company);
  const errors: Errors = {};
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name is too long.";
  if (!EMAIL.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
  if (company.length > 100) errors.company = "Company name is too long.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const plan = PLAN_IDS.find((p) => p === b.plan);
  const elapsed = typeof b.elapsed === "number" ? b.elapsed : Infinity;
  const bot = str(b.website) !== "" || elapsed < 1200; // hidden field filled, or submitted faster than a human can type
  return { ok: true, data: { name, email, company, plan }, bot };
}
