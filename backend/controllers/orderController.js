import db from "../config/db.js";
import crypto from "crypto";
import razorpay from "../utils/razorpay.js";

const orderController = {
  // 1. Get All Orders: Fetch all orders for dashboard
  getAllOrders: async (req, res, next) => {
    try {
      const query = `
        SELECT
          o.id,
          o.customer_name as "customerName",
          o.customer_email as "email",
          o.total_amount as "totalAmount",
          o.status as "paymentStatus",
          o.created_at as "createdAt",
          'SK-' || LPAD(o.id::text, 4, '0') as "orderId",
          'Office' as "selectedKit", -- Placeholder, would need proper mapping
          'Standard' as "material", -- Placeholder
          'M' as "size", -- Placeholder
          '[]'::json as "addons", -- Placeholder
          '{"heavyDutyTape": false, "extraDoorHangers": false}'::json as "orderBumps",
          CASE WHEN o.status = 'completed' THEN 'Stripe' ELSE 'UPI' END as "paymentMethod"
        FROM orders o
        ORDER BY o.created_at DESC;
      `;
      const result = await db.query(query);
      res.status(200).json(result.rows);
    } catch (error) {
      next(error);
    }
  },

  // 2. Get Single Order: Fetch order by ID
  getOrderById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const query = `
        SELECT
          o.id,
          o.customer_name as "customerName",
          o.customer_email as "email",
          o.total_amount as "totalAmount",
          o.status as "paymentStatus",
          o.created_at as "createdAt",
          'SK-' || LPAD(o.id::text, 4, '0') as "orderId",
          'Office' as "selectedKit",
          'Standard' as "material",
          'M' as "size",
          '[]'::json as "addons",
          '{"heavyDutyTape": false, "extraDoorHangers": false}'::json as "orderBumps",
          CASE WHEN o.status = 'completed' THEN 'Stripe' ELSE 'UPI' END as "paymentMethod"
        FROM orders o
        WHERE o.id = $1;
      `;
      const result = await db.query(query, [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  },

  // 3. Update Order: Update order details
  updateOrder: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { customerName, email, totalAmount, paymentStatus } = req.body;

      const query = `
        UPDATE orders
        SET customer_name = $1, customer_email = $2, total_amount = $3, status = $4, updated_at = NOW()
        WHERE id = $5
        RETURNING *;
      `;
      const result = await db.query(query, [customerName, email, totalAmount, paymentStatus, id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  },

  // 4. Delete Order: Delete an order
  deleteOrder: async (req, res, next) => {
    try {
      const { id } = req.params;
      const result = await db.query('DELETE FROM orders WHERE id = $1 RETURNING *;', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (error) {
      next(error);
    }
  },

  // 5. Create Order: Initiates the checkout process
  createOrder: async (req, res, next) => {
    const { categoryId, customerName, customerEmail, amount } = req.body;
    const client = await db.connect(); // Get a client for the transaction

    try {
      await client.query('BEGIN'); // Start Transaction

      // A. Create record in 'orders' table
      const orderQuery = `
        INSERT INTO orders (customer_name, customer_email, total_amount, status)
        VALUES ($1, $2, $3, 'pending')
        RETURNING id;
      `;
      const orderResult = await client.query(orderQuery, [customerName, customerEmail, amount]);
      const dbOrderId = orderResult.rows[0].id;

      // B. Create Razorpay Order
      const rzpOrder = await razorpay.orders.create({
        amount: amount * 100, // Amount in paise
        currency: "INR",
        receipt: `order_rcpt_${dbOrderId}`
      });

      // C. Create record in 'payments' table (Linked to order)
      const paymentQuery = `
        INSERT INTO payments (order_id, razorpay_order_id, amount, payment_status)
        VALUES ($1, $2, $3, 'initiated');
      `;
      await client.query(paymentQuery, [dbOrderId, rzpOrder.id, amount]);

      await client.query('COMMIT'); // Save changes to both tables

      res.status(201).json({
        success: true,
        razorpay_order_id: rzpOrder.id,
        amount: rzpOrder.amount,
        key_id: process.env.RAZORPAY_KEY_ID
      });
    } catch (error) {
      await client.query('ROLLBACK'); // Undo everything if it fails
      next(error);
    } finally {
      client.release();
    }
  },

  // 2. Verify Payment: Called after the popup closes
  verifyPayment: async (req, res, next) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const client = await db.connect();

    try {
      // 1. Verify Signature
      const hmac = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);
      hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
      const generated_signature = hmac.digest("hex");

      if (generated_signature !== razorpay_signature) {
        return res.status(400).json({ success: false, message: "Signature Mismatch" });
      }

      await client.query('BEGIN');

      // 2. Update Payments table
      const updatePayment = `
        UPDATE payments 
        SET razorpay_payment_id = $1, razorpay_signature = $2, payment_status = 'success'
        WHERE razorpay_order_id = $3
        RETURNING order_id;
      `;
      const payResult = await client.query(updatePayment, [razorpay_payment_id, razorpay_signature, razorpay_order_id]);
      
      const dbOrderId = payResult.rows[0].order_id;

      // 3. Update Orders table to 'completed'
      await client.query("UPDATE orders SET status = 'completed' WHERE id = $1", [dbOrderId]);

      await client.query('COMMIT');

      res.status(200).json({ success: true, message: "Payment successful" });
    } catch (error) {
      await client.query('ROLLBACK');
      next(error);
    } finally {
      client.release();
    }
  }
};

export default orderController;
