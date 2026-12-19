"use client";

import { CheckCircle2, Loader2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { PLANS, SITE, type PlanId } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "company" | "form", string>>;

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [plan, setPlan] = useState<PlanId | null>(null);
  const [message, setMessage] = useState("");
  const startedAt = useRef(0); // set on mount; used to spot instant bot submissions

  // Pricing buttons broadcast the chosen plan so the lead is tagged with their interest.
  useEffect(() => {
    startedAt.current = Date.now();
    const onPlan = (e: Event) => setPlan((e as CustomEvent<PlanId>).detail);
    window.addEventListener("lp:plan", onPlan);
    return () => window.removeEventListener("lp:plan", onPlan);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      website: String(fd.get("website") ?? ""), // honeypot - real people never fill it in
      plan: plan ?? undefined,
      elapsed: startedAt.current ? Date.now() - startedAt.current : 0,
    };
    const local: Errors = {};
    if (!body.name) local.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) local.email = "Please enter a valid email address.";
    if (Object.keys(local).length) { setErrors(local); return; }

    setErrors({}); setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setMessage(data.message ?? "You're on the list!");
        setStatus("success");
        track("waitlist_signup", { plan: plan ?? "none" });
        return;
      }
      setErrors(data.errors ?? { form: data.error ?? "Something went wrong. Please try again." });
      setStatus("error");
    } catch {
      setErrors({ form: "Network error. Please check your connection and try again." });
      setStatus("error");
    }
  }

  return (
    <section id="waitlist" className="scroll-mt-16 bg-gradient-to-b from-brand-50 to-brand-100 py-20" aria-labelledby="waitlist-title">
      <div className="mx-auto max-w-xl px-5">
        <div className="text-center">
          <h2 id="waitlist-title" className="section-title">Join the waitlist</h2>
          <p className="mt-4 text-lg text-muted">Be first in line for early access. <strong className="text-brand-900">{SITE.waitlistCount} teams</strong> have already joined.</p>
        </div>

        <div className="card mt-8 p-6 sm:p-8" aria-live="polite">
          {status === "success" ? (
            <div className="py-6 text-center">
              <CheckCircle2 aria-hidden className="mx-auto size-14 text-mint-500" />
              <h3 className="mt-4 font-heading text-3xl text-brand-950">You&rsquo;re in!</h3>
              <p className="mt-2 text-muted">{message}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5"
              onInput={(e) => { // clear a field's error as soon as the visitor edits it
                const key = (e.target as HTMLInputElement).name as keyof Errors;
                setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
              }}>
              {plan && (
                <p className="flex items-center justify-between rounded-xl bg-mint-100 px-4 py-2.5 text-sm font-semibold text-brand-900">
                  Interested in: {PLANS.find((p) => p.id === plan)?.name}
                  <button type="button" aria-label="Clear plan selection" onClick={() => setPlan(null)} className="grid size-7 place-items-center rounded-full hover:bg-white/60"><X aria-hidden className="size-4" /></button>
                </p>
              )}
              <Field id="name" label="Full name" autoComplete="name" error={errors.name} />
              <Field id="email" label="Work email" type="email" autoComplete="email" inputMode="email" error={errors.email} />
              <Field id="company" label="Company (optional)" autoComplete="organization" error={errors.company} required={false} />
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              {errors.form && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{errors.form}</p>}
              <button type="submit" disabled={status === "loading"} className="btn btn-primary w-full disabled:opacity-70">
                {status === "loading" ? <><Loader2 aria-hidden className="size-5 animate-spin" /> Joining...</> : "Join the waitlist"}
              </button>
              <p className="text-center text-xs text-muted">Free, no credit card. We&rsquo;ll only email you about your access. <Link className="underline" href="/privacy">Privacy Policy</Link></p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, type = "text", error, required = true, ...rest }: {
  id: string; label: string; type?: string; error?: string; required?: boolean; autoComplete?: string; inputMode?: "email";
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-950">{label}</label>
      <input id={id} name={id} type={type} required={required} className="field" aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined} {...rest} />
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
