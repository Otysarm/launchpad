import { Plus } from "lucide-react";

import { FAQS } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-5 py-20">
      <h2 className="section-title text-center">Frequently asked questions</h2>
      <div className="mt-10 space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} className="card group px-6 py-1">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-950 [&::-webkit-details-marker]:hidden">
              {f.q}<Plus aria-hidden className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-45" />
            </summary>
            <p className="pb-4 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
