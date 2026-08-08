export const runtime = "nodejs";

import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const formData = await request.formData();
  const title = formData.get("title")?.toString();
  const body = formData.get("body")?.toString();
  const tags = formData.get("tags")?.toString() || "";

  if (!title || !body) {
    return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  const savedCount = await prisma.snippet.count({ where: { userId: session.user.id } });
  const isPro = user?.stripePlan === "pro";

  if (!isPro && savedCount >= 5) {
    return new Response(JSON.stringify({ error: "Free limit reached" }), { status: 403 });
  }

  await prisma.snippet.create({ data: { title, body, tags, userId: session.user.id } });
  return new Response(JSON.stringify({ success: true }), { status: 201 });
}
