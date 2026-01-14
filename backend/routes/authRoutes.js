import express from "express";
import { auth } from "../config/auth.js";
import { fromNodeHeaders } from "better-auth/node";
import upload from "../middleware/upload.js";

const router = express.Router();

export const signUp = async (req, res) => {
  const { email, password, name, image } = req.body;
  const result = await auth.api.signUpEmail({
    body: { email, password, name, image, callbackURL: "/dashboard" },
  });

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return result;
};

export const signIn = async (req, res) => {
  const { email, password } = req.body;
  const result = await auth.api.signInEmail({
    body: { email, password, callbackURL: "/dashboard" },
  });

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return result;
};

export const signOut = async (req, res) => {
  const result = await auth.api.signOut({
    headers: { "Content-Type": "application/json" },
    body: { callbackURL: "/dashboard" },
  });

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  return result;
};

/**
 * @route   POST /api/auth/signup
 * @desc    Sign up a new user
 */
router.post("/signup", signUp);

/**
 * @route   POST /api/auth/signin
 * @desc    Sign in an existing user
 */
router.post("/signin", signIn);

/**
 * @route   POST /api/auth/signout
 * @desc    Sign out the current user
 */
router.post("/signout", signOut);

/**
 * @route   POST /api/auth/change-password
 * @desc    Change the current user's password
 */
router.post("/change-password", async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Get the current session
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Verify current password by attempting to sign in
    const signInResult = await auth.api.signInEmail({
      body: {
        email: session.user.email,
        password: currentPassword,
      },
    });

    if (signInResult.error) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    // Update the password in the account table
    const { db } = await import("../config/db.js");
    const { account } = await import("../utils/auth-schema.js");
    const { eq } = await import("drizzle-orm");

    await db
      .update(account)
      .set({ password: newPassword })
      .where(eq(account.userId, session.user.id));

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/**
 * @route   POST /api/auth/upload-profile-picture
 * @desc    Upload profile picture for the current user
 */
router.post("/upload-profile-picture", upload.single('profilePicture'), async (req, res) => {
  try {
    // Get the current session
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    // Update the user's image in the database
    const { db } = await import("../config/db.js");
    const { user } = await import("../utils/auth-schema.js");
    const { eq } = await import("drizzle-orm");

    await db
      .update(user)
      .set({ image: imageUrl })
      .where(eq(user.id, session.user.id));

    res.json({
      message: "Profile picture uploaded successfully",
      imageUrl: imageUrl
    });
  } catch (error) {
    console.error("Error uploading profile picture:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
