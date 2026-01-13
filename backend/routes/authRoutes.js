import express from "express";
import { auth } from "../middleware/auth";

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

export default router;
