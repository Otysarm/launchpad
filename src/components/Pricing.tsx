"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { track } from "@/lib/analytics";
import { ANNUAL_DISCOUNT, PLANS } from "@/lib/site";

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" className="scroll-mt-16 bg-brand-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-mint-700">Simple pricing</p>
          <h2 className="section-title mt-2">Pricing table</h2>
          <p className="mt-4 text-lg text-muted">Join the waitlist today to lock in launch pricing.</p>
          <div role="group" aria-label="Billing period" className="mx-auto mt-7 inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-brand-100">
            {[["Monthly", false], ["Annual", true]].map(([label, val]) => (
              <button key={String(label)} type="button" aria-pressed={annual === val} onClick={() => setAnnual(val as boolean)}
                className={`min-h-11 rounded-full px-5 text-sm font-bold transition-colors ${annual === val ? "bg-brand-700 text-white" : "text-brand-900 hover:bg-brand-50"}`}>
                {label as string}{val ? <span className={`ml-1.5 ${annual ? "text-mint-300" : "text-emerald-700"}`}>-20%</span> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p) => {
            const price = annual ? Math.round(p.monthly * (1 - ANNUAL_DISCOUNT)) : p.monthly;
            return (
              <div key={p.id} className={`card relative flex flex-col p-7 ${p.featured ? "border-2 border-mint-500 bg-mint-100/40 lg:-my-4 lg:py-11" : ""}`}>
                {p.featured && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-mint-700 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">Most popular</span>}
                <h3 className="font-heading text-3xl text-brand-950">{p.name}</h3>
                <p className="mt-1 text-muted">{p.blurb}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-heading text-6xl text-brand-950">${price}</span>
                  <span className="text-muted">/ month{annual ? ", billed yearly" : ""}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-ink"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-mint-500" />{f}</li>
                  ))}
                </ul>
                <a href="#waitlist" className={`btn mt-8 w-full ${p.featured ? "btn-primary" : "btn-light ring-1 ring-brand-100"}`}
                  onClick={() => { track("plan_click", { plan: p.id }); window.dispatchEvent(new CustomEvent("lp:plan", { detail: p.id })); }}>
                  Join waitlist for {p.name}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
