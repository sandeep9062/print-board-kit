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
          o.phone,
          o.address,
          o.city,
          o.pincode,
          o.total_amount as "totalAmount",
          o.status,
          o.order_status as "orderStatus",
          o.created_at as "createdAt",
          o.order_data,
          'SK-' || LPAD(o.id::text, 4, '0') as "orderId"
        FROM orders o
        ORDER BY o.created_at DESC;
      `;
      const result = await db.query(query);

      // First, fetch all addons to map IDs to names
      const addonsQuery = `SELECT id, name FROM addons`;
      const addonsResult = await db.query(addonsQuery);
      const addonMap = {};
      addonsResult.rows.forEach(addon => {
        addonMap[addon.id] = addon.name;
      });

      // Process the order_data JSONB to extract key information
      const processedOrders = result.rows.map(order => {
        const orderData = order.order_data || {};
        const cart = orderData.cart || [];
        const addOnQuantities = orderData.addOnQuantities || {};

        // Convert addons object to array format expected by dashboard
        const addons = Object.entries(addOnQuantities).map(([id, quantity]) => ({
          name: addonMap[id] || `Addon ${id}`,
          quantity: quantity
        }));

        // Map payment status
        const paymentStatusMap = {
          'completed': 'Paid',
          'pending': 'Pending',
          'failed': 'Failed'
        };

        return {
          ...order,
          addons: addons,
          orderBumps: orderData.orderBumpSelections || { heavyDutyTape: false, extraDoorHangers: false },
          paymentMethod: order.status === 'completed' ? 'Razorpay' : 'UPI',
          paymentStatus: paymentStatusMap[order.status] || 'Pending'
        };
      });

      res.status(200).json(processedOrders);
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
          o.phone,
          o.address,
          o.city,
          o.pincode,
          o.total_amount as "totalAmount",
          o.status,
          o.order_status as "orderStatus",
          o.created_at as "createdAt",
          o.order_data,
          'SK-' || LPAD(o.id::text, 4, '0') as "orderId"
        FROM orders o
        WHERE o.id = $1;
      `;
      const result = await db.query(query, [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      // First, fetch all addons to map IDs to names
      const addonsQuery = `SELECT id, name FROM addons`;
      const addonsResult = await db.query(addonsQuery);
      const addonMap = {};
      addonsResult.rows.forEach(addon => {
        addonMap[addon.id] = addon.name;
      });

      // Process the order_data JSONB to extract key information
      const order = result.rows[0];
      const orderData = order.order_data || {};
      const cart = orderData.cart || [];
      const addOnQuantities = orderData.addOnQuantities || {};

      // Convert addons object to array format expected by dashboard
      const addons = Object.entries(addOnQuantities).map(([id, quantity]) => ({
        name: addonMap[id] || `Addon ${id}`,
        quantity: quantity
      }));

      // Map payment status
      const paymentStatusMap = {
        'completed': 'Paid',
        'pending': 'Pending',
        'failed': 'Failed'
      };

      const processedOrder = {
        ...order,
        addons: addons,
        orderBumps: orderData.orderBumpSelections || { heavyDutyTape: false, extraDoorHangers: false },
        paymentMethod: order.status === 'completed' ? 'Razorpay' : 'UPI',
        paymentStatus: paymentStatusMap[order.status] || 'Pending'
      };

      res.status(200).json(processedOrder);
    } catch (error) {
      next(error);
    }
  },

  // 3. Update Order: Update order details
  updateOrder: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { customerName, email, totalAmount, orderStatus } = req.body;

      const query = `
        UPDATE orders
        SET customer_name = $1, customer_email = $2, total_amount = $3, order_status = $4, updated_at = NOW()
        WHERE id = $5
        RETURNING *;
      `;
      const result = await db.query(query, [customerName, email, totalAmount, orderStatus, id]);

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
    const {
      customerName,
      customerEmail,
      phone,
      address,
      city,
      pincode,
      cart,
      addOnQuantities,
      orderBumpSelections,
      totalAmount
    } = req.body;

    // Validate required fields
    if (!customerName || customerName.trim() === '') {
      return res.status(400).json({ success: false, message: 'Customer name is required' });
    }
    if (!customerEmail || customerEmail.trim() === '') {
      return res.status(400).json({ success: false, message: 'Customer email is required' });
    }
    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid total amount is required' });
    }
    if (!cart || !Array.isArray(cart) || cart.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart cannot be empty' });
    }

    const client = await db.connect(); // Get a client for the transaction

    try {
      await client.query('BEGIN'); // Start Transaction

      // Prepare comprehensive order data
      const orderData = {
        cart: cart,
        addOnQuantities: addOnQuantities,
        orderBumpSelections: orderBumpSelections,
        shipping: {
          address: address,
          city: city,
          pincode: pincode
        },
        orderPlacedAt: new Date().toISOString()
      };

      // A. Create record in 'orders' table with comprehensive data
      const orderQuery = `
        INSERT INTO orders (customer_name, customer_email, phone, address, city, pincode, total_amount, status, order_data)
        VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', $8)
        RETURNING id;
      `;
      const orderResult = await client.query(orderQuery, [
        customerName,
        customerEmail,
        phone || null,
        address || null,
        city || null,
        pincode || null,
        totalAmount,
        JSON.stringify(orderData)
      ]);
      const dbOrderId = orderResult.rows[0].id;

      // B. Create Razorpay Order
      const rzpOrder = await razorpay.orders.create({
        amount: totalAmount * 100, // Amount in paise
        currency: "INR",
        receipt: `order_rcpt_${dbOrderId}`
      });

      // C. Create record in 'payments' table (Linked to order)
      const paymentQuery = `
        INSERT INTO payments (order_id, razorpay_order_id, amount, payment_status)
        VALUES ($1, $2, $3, 'initiated');
      `;
      await client.query(paymentQuery, [dbOrderId, rzpOrder.id, totalAmount]);

      // D. Fetch addons details for the response
      let selectedAddons = [];
      if (addOnQuantities && Object.keys(addOnQuantities).length > 0) {
        const addonIds = Object.keys(addOnQuantities);
        const addonsQuery = `SELECT id, name, price FROM addons WHERE id = ANY($1::int[])`;
        const addonsResult = await client.query(addonsQuery, [addonIds]);
        const addonMap = {};
        addonsResult.rows.forEach(addon => {
          addonMap[addon.id] = addon;
        });

        selectedAddons = Object.entries(addOnQuantities).map(([id, quantity]) => ({
          id: parseInt(id),
          name: addonMap[id]?.name || `Addon ${id}`,
          price: addonMap[id]?.price || 0,
          quantity: quantity
        }));
      }

      await client.query('COMMIT'); // Save changes to both tables

      res.status(201).json({
        success: true,
        orderId: dbOrderId,
        razorpay_order_id: rzpOrder.id,
        amount: rzpOrder.amount,
        key_id: process.env.RAZORPAY_KEY_ID,
        addons: selectedAddons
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

      // Check if payment record was found and updated
      if (payResult.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(400).json({ success: false, message: "Payment record not found" });
      }

      const dbOrderId = payResult.rows[0].order_id;

      // 3. Update Orders table to 'completed'
      const orderResult = await client.query("UPDATE orders SET status = 'completed', updated_at = NOW() WHERE id = $1 RETURNING id", [dbOrderId]);

      // Check if order was found and updated
      if (orderResult.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(400).json({ success: false, message: "Order record not found" });
      }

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
