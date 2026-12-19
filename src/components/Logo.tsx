import { Rocket } from "lucide-react";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-heading text-2xl ${dark ? "text-brand-950" : "text-white"}`}>
      <Rocket aria-hidden className={`size-6 ${dark ? "text-brand-700" : "text-mint-300"}`} />
      LaunchPad
    </span>
  );
}
