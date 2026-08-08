import { getServerSession } from "next-auth";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

const getUser = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

export default async function BillingPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return (
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-12 text-slate-100">
        <p className="text-center text-xl text-slate-300">Please sign in to manage billing.</p>
        <Link href="/signin" className="mt-6 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950">
          Sign in
        </Link>
      </div>
    );
  }

  const user = await getUser(session.user.email);
  const plan = user?.stripePlan || "free";
  const status = user?.stripeStatus || "inactive";

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12 text-slate-100 sm:px-8">
      <div className="rounded-3xl border border-slate-700 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/25">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Billing</p>
            <h1 className="text-4xl font-semibold text-white">Subscription details</h1>
          </div>
          <Link href="/dashboard" className="inline-flex rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400">
            Back to dashboard
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Current plan</p>
            <p className="mt-2 text-3xl font-semibold text-white">{plan === "pro" ? "Pro" : "Free"}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">{status === "active" ? "Active subscription" : "No active subscription"}</p>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Next step</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Subscribe or cancel using Stripe checkout to update your plan in the app database.</p>
            <div className="mt-6 flex flex-col gap-3">
              <form action="/api/create-checkout-session" method="post">
                <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                  Upgrade to Pro
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
