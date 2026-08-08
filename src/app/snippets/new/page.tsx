import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export default async function NewSnippetPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    redirect("/signin");
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  const savedCount = await prisma.snippet.count({ where: { userId: session?.user?.id } });
  const isPro = user?.stripePlan === "pro";

  if (!isPro && savedCount >= 5) {
    return (
      <div className="mx-auto min-h-screen max-w-3xl px-6 py-12 text-slate-100 sm:px-8">
        <div className="rounded-3xl border border-slate-700 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/25">
          <h1 className="text-3xl font-semibold text-white">Unlock more saves</h1>
          <p className="mt-4 text-slate-400">Free tier is limited to 5 snippets. Upgrade to Pro to add unlimited prompts.</p>
          <a href="/billing" className="mt-6 inline-flex rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
            Manage billing
          </a>
        </div>
      </div>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12 text-slate-100 sm:px-8">
      <div className="rounded-3xl border border-slate-700 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/25">
        <h1 className="text-3xl font-semibold text-white">Create a new snippet</h1>
        <form action="/api/snippets" method="post" className="mt-8 flex flex-col gap-6">
          <label className="flex flex-col gap-3 text-sm text-slate-300">
            Title
            <input
              name="title"
              type="text"
              required
              className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500"
            />
          </label>
          <label className="flex flex-col gap-3 text-sm text-slate-300">
            Tags (comma separated)
            <input
              name="tags"
              type="text"
              className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500"
            />
          </label>
          <label className="flex flex-col gap-3 text-sm text-slate-300">
            Prompt body
            <textarea
              name="body"
              rows={8}
              required
              className="rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-cyan-500"
            />
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
              Save snippet
            </button>
            <a href="/dashboard" className="text-sm text-slate-300 underline underline-offset-4 hover:text-white">
              Back to dashboard
            </a>
          </div>
        </form>
      </div>
    </main>
  );
}
