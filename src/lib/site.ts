/** Single source of truth for copy, pricing and SEO data. Edit here, not in components. */
export const SITE = {
  name: "LaunchPad",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  tagline: "Accelerate your growth",
  description:
    "LaunchPad is the growth platform for B2B SaaS teams: automate outreach, unify your pipeline analytics and launch faster. Join the waitlist for early access.",
  waitlistCount: "2,000+",
  twitter: "@launchpadhq",
};

export const NAV = [
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#customers", label: "Customers" },
  { href: "/#faq", label: "FAQ" },
];

export type FeatureIcon = "speed" | "scale" | "security" | "automation" | "analytics" | "integrations";
export const FEATURES: { icon: FeatureIcon; title: string; body: string }[] = [
  { icon: "speed", title: "Speed", body: "Go from idea to live campaign in minutes. Pre-built launch playbooks remove the busywork so your team ships faster." },
  { icon: "scale", title: "Scale", body: "From your first 100 leads to your first 100,000. Infrastructure that grows with your pipeline, with no re-platforming." },
  { icon: "security", title: "Security", body: "Encryption in transit and at rest, role-based access and audit trails, so security reviews stop blocking deals." },
  { icon: "automation", title: "Automation", body: "Trigger-based nurture flows follow up with every lead at the right moment, without a spreadsheet in sight." },
  { icon: "analytics", title: "Analytics", body: "One live view of sources, funnel conversion and revenue impact, so you know what is actually working." },
  { icon: "integrations", title: "Integrations", body: "Connect the CRM, email and data tools you already use. Two-way sync keeps every record up to date." },
];

export type PlanId = "starter" | "pro" | "enterprise";
export const PLANS: { id: PlanId; name: string; blurb: string; monthly: number; featured?: boolean; features: string[] }[] = [
  { id: "starter", name: "Starter", blurb: "For founders validating a launch.", monthly: 29,
    features: ["1 workspace", "Up to 3 team members", "Core analytics", "5 integrations", "Email support"] },
  { id: "pro", name: "Pro", blurb: "For teams ready to scale growth.", monthly: 79, featured: true,
    features: ["Unlimited workspaces", "Up to 10 team members", "Funnels & attribution", "Automation workflows", "Unlimited integrations", "Priority support"] },
  { id: "enterprise", name: "Enterprise", blurb: "For orgs with advanced needs.", monthly: 199,
    features: ["Unlimited team members", "SSO & audit logs", "Dedicated success manager", "Custom SLAs", "Private onboarding"] },
];
export const ANNUAL_DISCOUNT = 0.2;

// Placeholder testimonials - replace with real customer quotes before launch.
export const TESTIMONIALS = [
  { name: "Alex Rivera", role: "VP Growth", company: "Northwind", icon: "hexagon", quote: "LaunchPad changed our trajectory. We went from scattered tools to one launch playbook in a single week." },
  { name: "Priya Nair", role: "Head of Operations", company: "Finlytic", icon: "layers", quote: "Setup took an afternoon, and our pipeline reporting finally matches reality. The team trusts the numbers." },
  { name: "Marcus Chen", role: "CTO", company: "Stackwise", icon: "cloud", quote: "The security posture and the integrations won over our engineers and our finance team at the same time." },
  { name: "Sofia Almeida", role: "Founder", company: "Cloudbase", icon: "compass", quote: "Automated nurture flows helped us hit our waitlist goal three weeks early. I would not launch without it." },
] as const;

export const FAQS = [
  { q: "When does LaunchPad launch?", a: "We are onboarding the waitlist in batches ahead of public launch. Joining now puts you at the front of the line and locks in launch pricing." },
  { q: "Is joining the waitlist free?", a: "Yes. Joining is free, takes ten seconds, and does not require a credit card. We will only email you about your access and major product news." },
  { q: "Which tools does LaunchPad integrate with?", a: "At launch: HubSpot, Mailchimp, Salesforce, Slack, Google Workspace and Stripe, plus a REST API and webhooks for everything else." },
  { q: "How do you handle my data?", a: "Data is encrypted in transit and at rest, and we never sell it. You can export or delete your information at any time. See our Privacy Policy for details." },
  { q: "Can I change plans later?", a: "Absolutely. Upgrade, downgrade or cancel whenever you like. Annual billing saves 20% compared with paying monthly." },
];
