import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import pool from "../config/db.js";
import { user, session, account, verification } from "../utils/auth-schema.js";
import { nextCookies } from "better-auth/next-js";
const db = drizzle(pool);

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user, session, account, verification },
  }),
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  plugins: [nextCookies()],

  trustedOrigins: ["http://localhost:3000", "http://localhost:3001"], // Your Next.js URL
});
