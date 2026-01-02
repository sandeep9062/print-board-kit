import express from "express";
import analyticsController from "../controllers/analyticsController.js";

const router = express.Router();

/**
 * @route   GET /api/analytics
 * @desc    Get analytics data for dashboard
 */
router.get("/", analyticsController.getAnalytics);

/**
 * @route   GET /api/analytics/dashboard-stats
 * @desc    Get dashboard overview stats
 */
router.get("/dashboard-stats", analyticsController.getDashboardStats);

export default router;
