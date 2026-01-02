import db from "./config/db.js";
import fs from "fs";

async function setupDatabase() {
  try {
    // 1. Check if we can get the current time from the DB
    const res = await db.query("SELECT NOW()");
    console.log("✅ Database Connection Successful!");
    console.log("Current DB Time:", res.rows[0].now);

    // 2. Check if your tables exist
    const tableCheck = await db.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'"
    );
    console.log("Existing Tables:", tableCheck.rows.map(t => t.table_name));

    // 3. Create addons table if it doesn't exist
    console.log("📝 Setting up database schema...");
    const schemaSQL = fs.readFileSync('./schema.sql', 'utf8');
    await db.query(schemaSQL);
    console.log("✅ Database schema setup completed!");

    // 4. Check tables again
    const updatedTableCheck = await db.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'"
    );
    console.log("Updated Tables:", updatedTableCheck.rows.map(t => t.table_name));

  } catch (err) {
    console.error("❌ Database Setup Failed!");
    console.error("Error details:", err.message);
  } finally {
    process.exit();
  }
}

setupDatabase();
