import { BarChart3, Gauge, Maximize2, Plug, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

import { FEATURES, type FeatureIcon } from "@/lib/site";

const ICONS: Record<FeatureIcon, LucideIcon> = {
  speed: Gauge, scale: Maximize2, security: ShieldCheck, automation: Workflow, analytics: BarChart3, integrations: Plug,
};

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-mint-700">Why LaunchPad</p>
        <h2 className="section-title mt-2">Feature highlights</h2>
        <p className="mt-4 text-lg text-muted">Everything you need to turn a launch date into a growth engine.</p>
      </div>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = ICONS[f.icon];
          return (
            <li key={f.title} className="card reveal p-6 transition-transform hover:-translate-y-1" style={{ animationDelay: `${(i % 3) * 60}ms` }}>
              <span className="grid size-14 place-items-center rounded-2xl bg-mint-100 text-mint-500"><Icon aria-hidden className="size-7" /></span>
              <h3 className="mt-5 font-heading text-2xl text-brand-950">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
