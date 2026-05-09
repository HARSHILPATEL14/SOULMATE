import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy', {
  // apiVersion is handled automatically by latest SDK, but we can omit or provide
});

// @desc    Create Stripe Payment Intent
// @route   POST /api/payments/create-payment-intent
// @access  Public
export const createPaymentIntent = async (req, res) => {
  try {
    const { items, amount } = req.body;

    if (!amount) {
      return res.status(400).json({ message: "Amount is required" });
    }

    // Stripe expects amount in the smallest currency unit (e.g., paise for INR)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), 
      currency: 'inr',
      description: 'SoleMate E-Commerce Purchase',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Stripe Error:", error);
    res.status(500).json({ message: error.message });
  }
};
