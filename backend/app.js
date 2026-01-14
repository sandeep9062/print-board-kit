import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Route Imports
import orderRoutes from "./routes/orderRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import addonRoutes from "./routes/addonRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import paymentRoutes from "./routes/payment.js";
import errorHandler from "./middleware/errorHandler.js";

import { toNodeHandler, fromNodeHeaders } from "better-auth/node";
import { auth } from "./config/auth.js";

dotenv.config();

// Fix for __dirname in ES Modules (Required for static files)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true, // Crucial for cookies
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Helps with form-data parsing

// Better Auth handler (Place BEFORE express.json())
app.use("/api/auth", toNodeHandler(auth));

// Custom auth routes (additional endpoints)
app.use("/api/auth", authRoutes);

// Example protected route
app.get("/api/protected", async (req, res) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!session) return res.status(401).json({ message: "Unauthenticated" });
  res.json({ message: "Hello " + session.user.name });
});

// 2. Static Folder Setup
// This allows you to view images at http://localhost:5001/uploads/your-image.jpg
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// 3. API Routes
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/addons", addonRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api", paymentRoutes);

// 4. Root Route
app.get("/", (req, res) => {
  res.send("SignageKit API is running correctly...");
});

// 5. Global Error Handler (Must be the very last middleware)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`👍 Server running on port ${PORT}`));
