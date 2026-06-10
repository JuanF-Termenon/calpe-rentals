import Stripe from "stripe";
import { PLANS, type Plan } from "@/types/database";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

export const STRIPE_PLANS: Record<Exclude<Plan, "trial">, { priceId: string; plan: Plan }> = {
  starter: {
    priceId: process.env.STRIPE_STARTER_PRICE_ID ?? "",
    plan: "starter",
  },
  pro: {
    priceId: process.env.STRIPE_PRO_PRICE_ID ?? "",
    plan: "pro",
  },
  enterprise: {
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID ?? "",
    plan: "enterprise",
  },
};

export function getPlanDetails(plan: Plan) {
  return PLANS[plan];
}
