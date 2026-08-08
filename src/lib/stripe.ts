import Stripe from "stripe";

let _stripe: Stripe | null = null;
export function getStripe(): Stripe | null {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      // Warn at runtime (non-sensitive) so deploy logs show missing configuration
      // without throwing during module evaluation.
      // Do NOT log the secret value.
      // This helps diagnose missing Stripe keys in environments like Vercel.
      // eslint-disable-next-line no-console
      console.warn("Stripe not configured: STRIPE_SECRET_KEY is missing");
      return null;
    }
    _stripe = new Stripe(key, { apiVersion: "2022-11-15" });
  }
  return _stripe;
}

export const stripePriceProId = process.env.STRIPE_PRICE_PRO_ID || "";
export const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";
