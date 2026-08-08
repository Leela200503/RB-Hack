import { getStripe, stripePriceProId } from "@/lib/stripe";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) {
    return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return new Response(JSON.stringify({ error: "Stripe not configured" }), { status: 500 });
  }

  const customerId = user.stripeCustomerId ?? (await stripe.customers.create({ email: user.email })).id;
  if (!user.stripeCustomerId) {
    await prisma.user.update({ where: { id: user.id }, data: { stripeCustomerId: customerId } });
  }

  const stripeSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer: customerId,
    line_items: [{ price: stripePriceProId, quantity: 1 }],
    subscription_data: {
      metadata: {
        userId: user.id,
      },
    },
    success_url: `${process.env.NEXTAUTH_URL}/billing?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXTAUTH_URL}/billing`,
  });

  if (!stripeSession.url) {
    return new Response(JSON.stringify({ error: "Checkout URL not available" }), { status: 500 });
  }

  return Response.redirect(stripeSession.url, 303);
}
