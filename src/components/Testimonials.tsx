"use client";

import { ChevronLeft, ChevronRight, Cloud, Compass, Hexagon, Layers, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { TESTIMONIALS } from "@/lib/site";
import Avatar from "./Avatar";

const LOGOS: Record<string, LucideIcon> = { hexagon: Hexagon, layers: Layers, cloud: Cloud, compass: Compass };

export default function Testimonials() {
  const scroller = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;

  const goTo = useCallback((i: number) => {
    const el = scroller.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const w = (el.children[0] as HTMLElement).offsetWidth + 20;
    const i = Math.min(n - 1, Math.max(0, Math.round(el.scrollLeft / w)));
    setIndex((prev) => (prev === i ? prev : i));
  };

  // Gentle autoplay: paused on hover/focus, and never runs for visitors who prefer reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => goTo((index + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused, index, goTo, n]);

  return (
    <section id="customers" className="scroll-mt-16 py-20" aria-labelledby="customers-title">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-mint-700">Loved by early teams</p>
          <h2 id="customers-title" className="section-title mt-2">Testimonials</h2>
        </div>

        <div className="relative mt-12" role="region" aria-roledescription="carousel" aria-label="Customer testimonials"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <ul ref={scroller} onScroll={onScroll} className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TESTIMONIALS.map((t, i) => {
              const Logo = LOGOS[t.icon];
              return (
                <li key={t.name} className="card w-[85%] shrink-0 snap-start p-6 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
                  <div role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
                  <div className="flex items-center gap-4">
                    <Avatar name={t.name} />
                    <div><p className="font-bold text-brand-950">{t.name}</p><p className="text-sm text-muted">{t.role}</p></div>
                  </div>
                  <blockquote className="mt-5 leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
                  <p className="mt-5 flex items-center gap-2 border-t border-brand-100 pt-4 font-semibold text-brand-900"><Logo aria-hidden className="size-5 text-brand-700" />{t.company}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex items-center justify-center gap-4">
            <button type="button" aria-label="Previous testimonial" onClick={() => goTo((index - 1 + n) % n)} className="grid size-11 place-items-center rounded-full border border-brand-100 bg-white shadow-sm hover:bg-brand-50"><ChevronLeft aria-hidden /></button>
            <div className="flex gap-2" role="group" aria-label="Choose testimonial">
              {TESTIMONIALS.map((t, i) => (
                <button key={t.name} type="button" aria-label={`Show testimonial ${i + 1}`} aria-current={i === index} onClick={() => goTo(i)} className="grid size-8 place-items-center">
                  <span className={`block h-2 rounded-full transition-all ${i === index ? "w-7 bg-brand-700" : "w-2 bg-brand-100"}`} />
                </button>
              ))}
            </div>
            <button type="button" aria-label="Next testimonial" onClick={() => goTo((index + 1) % n)} className="grid size-11 place-items-center rounded-full border border-brand-100 bg-white shadow-sm hover:bg-brand-50"><ChevronRight aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
