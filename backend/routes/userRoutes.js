import express from "express";
import { getProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/auth.js"; // A custom middleware you'll make

const router = express.Router();

// Only logged-in users can hit this route
router.get("/profile", authMiddleware, getProfile);

export default router;