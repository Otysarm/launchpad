"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { track } from "@/lib/analytics";
import { NAV } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-950/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/#top" aria-label="LaunchPad home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="inline-block px-1 py-2 text-sm font-medium text-white/85 hover:text-white">{n.label}</Link>
          ))}
          <Link href="/#waitlist" onClick={() => track("cta_click", { where: "header" })} className="btn btn-light !min-h-10 !px-5 text-sm">Join the Waitlist</Link>
        </nav>
        <button type="button" className="grid size-11 place-items-center rounded-lg text-white md:hidden" aria-expanded={open}
          aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 bg-brand-950 px-5 pb-5 md:hidden">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium text-white/90">{n.label}</a></li>
            ))}
          </ul>
          <Link href="/#waitlist" onClick={() => setOpen(false)} className="btn btn-light mt-2 w-full">Join the Waitlist</Link>
        </nav>
      )}
    </header>
  );
}
