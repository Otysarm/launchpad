import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = { title: "Privacy Policy", description: "How LaunchPad collects and uses waitlist data.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-5 py-16 leading-relaxed text-ink">
        <h1 className="section-title">Privacy Policy</h1>
        <p className="mt-2 text-muted">Template text - have it reviewed by counsel before launch.</p>
        <h2 className="mt-8 text-xl font-bold">What we collect</h2>
        <p className="mt-2">When you join the waitlist we collect your name, work email and (optionally) company name, plus the pricing plan you were looking at.</p>
        <h2 className="mt-8 text-xl font-bold">How we use it</h2>
        <p className="mt-2">We use it to manage your place on the waitlist and email you about early access and major product news. Your details are stored with our email provider (Mailchimp) and CRM (HubSpot). We never sell your data.</p>
        <h2 className="mt-8 text-xl font-bold">Your choices</h2>
        <p className="mt-2">You can unsubscribe from any email, and ask us to access, correct or delete your data at any time by contacting privacy@launchpad.example.</p>
        <p className="mt-10"><Link className="font-semibold text-brand-700 underline" href="/">&larr; Back to home</Link></p>
      </main>
      <Footer />
    </>
  );
}
