export const runtime = "nodejs";

import { hash } from "bcryptjs";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();
  const email = body.email?.toString().toLowerCase();
  const password = body.password?.toString();
  const name = body.name?.toString() ?? "";

  if (!email || !password) {
    return new Response(JSON.stringify({ error: "Missing email or password." }), { status: 400 });
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return new Response(JSON.stringify({ error: "Email already in use." }), { status: 409 });
  }

  const hashedPassword = await hash(password, 12);
  await prisma.user.create({
    data: {
      email,
      name,
      hashedPassword,
      stripePlan: "free",
      stripeStatus: "inactive",
    },
  });

  return new Response(JSON.stringify({ success: true }), { status: 201 });
}
