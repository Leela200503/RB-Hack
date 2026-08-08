import { getServerSession } from "next-auth";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

const getSnippets = async (userId: string) => {
  return prisma.snippet.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return (
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-12 text-slate-100">
        <p className="text-center text-xl text-slate-300">Please sign in to access your dashboard.</p>
        <Link href="/signin" className="mt-6 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950">
          Sign in
        </Link>
      </div>
    );
  }

  const snippets = await getSnippets(session.user.id);
  const isPro = session.user.stripePlan === "pro";

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12 text-slate-100 sm:px-8">
      <div className="flex flex-col gap-6 rounded-3xl border border-slate-700 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/25">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Welcome back</p>
            <h1 className="text-4xl font-semibold text-white">Your prompt library</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Your plan: <span className="font-semibold text-white">{session.user.stripePlan ?? "free"}</span> · {isPro ? "Unlimited saves enabled." : "5 snippet limit applies."}
            </p>
          </div>
          <Link href="/billing" className="inline-flex rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400">
            Manage billing
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-[1fr_300px]">
          <section className="rounded-3xl border border-slate-700 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold text-white">Snippets</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Create reusable prompts and save them to your account. Free users are limited to 5 saved snippets.</p>
            <Link href="/snippets/new" className="mt-6 inline-flex rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              New snippet
            </Link>
            <div className="mt-8 space-y-4">
              {snippets.length ? (
                snippets.map((snippet) => (
                  <div key={snippet.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-sm font-semibold text-white">{snippet.title}</p>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-300">{snippet.body}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500">{snippet.tags}</p>
                  </div>
                ))
              ) : (
                <p className="mt-6 text-sm text-slate-400">No snippets yet. Save your first prompt to get started.</p>
              )}
            </div>
          </section>

          <aside className="space-y-6 rounded-3xl border border-slate-700 bg-slate-900/90 p-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Product usage</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">Each saved snippet is stored securely with your account. Pro users get unlimited prompts.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Limit</p>
              <p className="mt-2 text-3xl font-semibold text-white">{isPro ? "Unlimited" : "5"}</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
