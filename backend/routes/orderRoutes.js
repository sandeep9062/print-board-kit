import express from "express";
import orderController from "../controllers/orderController.js";

const router = express.Router();

/**
 * @route   GET /api/orders
 * @desc    Get all orders for dashboard
 */
router.get("/", orderController.getAllOrders);

/**
 * @route   GET /api/orders/:id
 * @desc    Get a single order by ID
 */
router.get("/:id", orderController.getOrderById);

/**
 * @route   PUT /api/orders/:id
 * @desc    Update an order
 */
router.put("/:id", orderController.updateOrder);

/**
 * @route   DELETE /api/orders/:id
 * @desc    Delete an order
 */
router.delete("/:id", orderController.deleteOrder);

/**
 * @route   POST /api/orders/create
 * @desc    Create a new Razorpay order and save to Postgres
 */
router.post("/create", orderController.createOrder);

/**
 * @route   POST /api/orders/verify
 * @desc    Verify Razorpay signature and update Postgres order status
 */
router.post("/verify", orderController.verifyPayment);

export default router;
