import { SITE } from "@/lib/site";
import HeroArt from "./HeroArt";

const INITIALS = [["AR", "#14b8a6"], ["PN", "#ffb020"], ["MC", "#7fb3ff"], ["SA", "#f472b6"]];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden text-white"
      style={{ backgroundImage: "radial-gradient(900px 500px at 85% 20%, #1a6fe0 0%, transparent 60%), linear-gradient(135deg, #071d44 0%, #0a2c66 45%, #0b4a9e 100%)" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.07]"
        style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 pb-20 pt-14 md:grid-cols-[1.05fr_.95fr] md:pb-28 md:pt-20">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-mint-300">
            <span aria-hidden className="size-2 rounded-full bg-mint-300" /> Early access is now open
          </p>
          <h1 className="font-heading text-[clamp(3rem,8.5vw,5.6rem)]">Accelerate<br />your growth</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            The launch platform for B2B SaaS teams. Automate outreach, unify pipeline analytics and go to market in weeks, not quarters.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#waitlist" className="btn btn-light">Join the waitlist</a>
            <a href="#features" className="btn btn-ghost">See how it works</a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden>
              {INITIALS.map(([t, c]) => (
                <span key={t} className="grid size-9 place-items-center rounded-full border-2 border-brand-900 text-[11px] font-bold text-brand-950" style={{ background: c }}>{t}</span>
              ))}
            </div>
            <p className="text-sm text-white/85"><strong className="text-white">{SITE.waitlistCount}</strong> teams are already on the waitlist</p>
          </div>
        </div>
        <HeroArt className="mx-auto w-full max-w-[520px]" />
      </div>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-[-1px] left-0 h-10 w-full text-white md:h-14"><path fill="currentColor" d="M0 60V28C240 0 480 0 720 22s480 30 720 4v34z" /></svg>
    </section>
  );
}
