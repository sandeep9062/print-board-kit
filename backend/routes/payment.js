import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Step 1: Create Order
router.post('/create-order', async (req, res) => {
  try {
    const { amount } = req.body;

    // Validate amount
    if (!amount || amount <= 0 || !isFinite(amount)) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    // Handle decimal amounts properly to avoid floating point precision issues
    const amountInRupees = parseFloat(amount);
    const amountInPaise = Math.round(amountInRupees * 100);

    // Ensure minimum amount (1 paise) and reasonable maximum
    if (amountInPaise < 1 || amountInPaise > 10000000) { // Max 1 lakh rupees
      return res.status(400).json({ error: "Amount out of valid range" });
    }

    const options = {
      amount: amountInPaise, // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: "receipt_" + Math.random().toString(36).substring(7),
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// Step 2: Verify Payment Signature
router.post('/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign.toString())
    .digest("hex");

  if (razorpay_signature === expectedSign) {
    return res.status(200).json({ message: "Payment verified successfully" });
  } else {
    return res.status(400).json({ message: "Invalid signature sent!" });
  }
});

export default router;
