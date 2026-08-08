import Stripe from "stripe";
import { stripeWebhookSecret, getStripe } from "@/lib/stripe";
import prisma from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !stripeWebhookSecret) {
    return new Response(JSON.stringify({ error: "Webhook configuration missing" }), { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return new Response(JSON.stringify({ error: "Stripe not configured" }), { status: 500 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, stripeWebhookSecret);
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid webhook signature" }), { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const subscriptionId = typeof session.subscription === "string" ? session.subscription : session.subscription?.id;

    if (userId && subscriptionId) {
      await prisma.user.update({
        where: { id: userId },
        data: {
          stripeSubscriptionId: subscriptionId,
          stripePlan: "pro",
          stripeStatus: "active",
        },
      });
    }
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 });
}
