import { NextResponse } from "next/server";
import { stripe, STRIPE_PLANS } from "@/lib/stripe";
import type { Plan } from "@/types/database";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const plan = formData.get("plan") as Exclude<Plan, "trial">;

    if (!plan || !STRIPE_PLANS[plan]?.priceId) {
      return NextResponse.json(
        { error: "Plan no válido o Stripe no configurado" },
        { status: 400 }
      );
    }

    const origin = request.headers.get("origin") ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: STRIPE_PLANS[plan].priceId, quantity: 1 }],
      success_url: `${origin}/settings?success=true`,
      cancel_url: `${origin}/settings?canceled=true`,
      metadata: { plan },
    });

    if (session.url) {
      return NextResponse.redirect(session.url);
    }

    return NextResponse.json({ error: "No se pudo crear la sesión" }, { status: 500 });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Error al procesar el pago" },
      { status: 500 }
    );
  }
}
