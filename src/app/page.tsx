import Link from "next/link";

const pricing = [
  {
    name: "Free",
    price: "$0/mo",
    description: "Save up to 5 snippets, basic tagging, and a personal prompt library.",
    features: ["5 saved snippets", "Basic search", "Free account"],
    href: "/signin",
  },
  {
    name: "Pro",
    price: "$12/mo",
    description: "Unlimited snippets, advanced search, and billing management.",
    features: ["Unlimited snippets", "Advanced filtering", "Manage subscription"],
    href: "/billing",
  },
];

const highlights = [
  {
    title: "Build a prompt library",
    text: "Save reusable text snippets and prompts with titles and tags for fast reuse.",
  },
  {
    title: "Per-user persistence",
    text: "Your saved prompts stay with your account and load automatically on every visit.",
  },
  {
    title: "Subscription gating",
    text: "Free users are limited to 5 snippets, while Pro users unlock unlimited saves.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-12 text-slate-100 sm:px-8">
      <section className="grid gap-10 rounded-3xl bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/30 ring-1 ring-slate-700/60 sm:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col justify-center gap-6">
          <p className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-500/20">
            Real SaaS demo
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Prompt Vault — save, organize, and reuse prompt snippets.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            Create a reusable prompt library with authentication, Stripe-powered subscriptions, and per-user persisted data all working end-to-end.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/signin" className="inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Get started
            </Link>
            <Link href="/dashboard" className="inline-flex rounded-full border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400">
              View dashboard
            </Link>
          </div>
        </div>
        <div className="grid gap-4 rounded-3xl bg-slate-950/80 p-8">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {pricing.map((plan) => (
          <div key={plan.name} className="rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">{plan.name}</h2>
            <p className="mt-4 text-4xl font-semibold text-cyan-300">{plan.price}</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">{plan.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span className="mt-1 text-cyan-400">•</span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href={plan.href} className="inline-flex rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                {plan.name === "Pro" ? "Try Pro" : "Sign in free"}
              </Link>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
