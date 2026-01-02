import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Razorpay instance with your API Credentials
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * Check if keys are loaded correctly to prevent runtime crashes
 */
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error("❌ RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is missing in .env file");
}

export default razorpay;