import { NextResponse } from "next/server";
import { recordPaidEmail } from "@/lib/db";
import { getCheckoutEmail, parseStripeEvent, verifyStripeSignature } from "@/lib/lemonsqueezy";

// Kept at legacy path for compatibility with earlier architecture docs.
// This endpoint processes Stripe Payment Link webhooks.
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "STRIPE_WEBHOOK_SECRET is not configured" }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  const rawBody = await request.text();
  const isValid = verifyStripeSignature(rawBody, signature, secret);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  const event = parseStripeEvent(rawBody);

  if (event.type === "checkout.session.completed") {
    const email = getCheckoutEmail(event);
    if (email) {
      await recordPaidEmail(email, event.id);
    }
  }

  return NextResponse.json({ received: true });
}
