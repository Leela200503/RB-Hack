import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing STRIPE_SECRET_KEY environment variable.");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2022-11-15",
});

export const stripePriceProId = process.env.STRIPE_PRICE_PRO_ID || "";
export const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";
