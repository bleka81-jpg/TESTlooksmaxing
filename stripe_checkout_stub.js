// stripe_checkout_stub.js
// Use only in a backend/serverless environment.
// Install stripe and set STRIPE_SECRET_KEY in Vercel env variables.

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [{
      price_data: {
        currency: "eur",
        product_data: { name: "Looxmaxx AI Simulations" },
        unit_amount: 1499
      },
      quantity: 1
    }],
    success_url: `${process.env.PUBLIC_URL}/success`,
    cancel_url: `${process.env.PUBLIC_URL}/cancel`
  });

  res.status(200).json({ url: session.url });
}
