import Link from "next/link";

import { NAV } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="inline-block py-1.5 hover:text-white">{n.label}</Link>)}
          <Link href="/privacy" className="inline-block py-1.5 hover:text-white">Privacy</Link>
        </nav>
        <p className="text-sm">&copy; {new Date().getFullYear()} LaunchPad. All rights reserved.</p>
      </div>
    </footer>
  );
}
