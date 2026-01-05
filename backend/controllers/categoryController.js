import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE,
});

const categoryController = {
  // 1. Get all categories with their signs (Using SQL JOIN)
  getAllCategories: async (req, res, next) => {
    try {
      const query = `
        SELECT c.*,
               COALESCE(json_agg(
                 json_build_object(
                   'id', s.id,
                   'category_id', s.category_id,
                   'sign_text', s.sign_text,
                   'size', s.size,
                   'stickerkit_price', s.stickerkit_price,
                   'standardkit_price', s.standardkit_price,
                   'premiumkit_price', s.premiumkit_price,
                   'media', s.media,
                   'is_active', s.is_active
                 )
               ) FILTER (WHERE s.id IS NOT NULL), '[]'::json) as signs
        FROM categories c
        LEFT JOIN category_signs s ON c.id = s.category_id
        GROUP BY c.id
        ORDER BY c.name ASC;
      `;
      const result = await pool.query(query);
      res
        .status(200)
        .json({ success: true, count: result.rowCount, data: result.rows });
    } catch (error) {
      next(error);
    }
  },

  // 2. Get a single category by ID
  getCategoryById: async (req, res, next) => {
    const { id } = req.params;
    try {
      const query = `
        SELECT c.*,
               COALESCE(json_agg(
                 json_build_object(
                   'id', s.id,
                   'category_id', s.category_id,
                   'sign_text', s.sign_text,
                   'size', s.size,
                   'stickerkit_price', s.stickerkit_price,
                   'standardkit_price', s.standardkit_price,
                   'premiumkit_price', s.premiumkit_price,
                   'media', s.media,
                   'is_active', s.is_active
                 )
               ) FILTER (WHERE s.id IS NOT NULL), '[]'::json) as signs
        FROM categories c
        LEFT JOIN category_signs s ON c.id = s.category_id
        WHERE c.id = $1
        GROUP BY c.id;
      `;
      const result = await pool.query(query, [id]);
      if (result.rowCount === 0)
        return res.status(404).json({ message: "Not found" });
      res.status(200).json({ success: true, data: result.rows[0] });
    } catch (error) {
      next(error);
    }
  },

  // 3. Create a new category (With media and signs support)
  createCategory: async (req, res, next) => {
    const {
      id,
      name,
      industry,
      icon,
      description,
      media,
      stickerkit_price,
      standardkit_price,
      premiumkit_price,
      signs,
      is_active,
    } = req.body;

    // Handle media from request body (already uploaded URLs)
    let mediaData = media;
    if (typeof media === "string") {
      try {
        mediaData = JSON.parse(media);
      } catch (e) {
        mediaData = [];
      }
    }
    if (!Array.isArray(mediaData)) {
      mediaData = [];
    }

    // Also handle media from uploaded files if present (fallback)
    if (req.files && req.files.length > 0) {
      const uploadedMedia = req.files.map((file) => ({
        type: file.mimetype.startsWith("video/") ? "video" : "image",
        url: `/uploads/${file.filename}`,
      }));
      mediaData = [...mediaData, ...uploadedMedia];
    }

    // Handle signs
    let signsData = signs;
    if (typeof signs === "string") {
      try {
        signsData = JSON.parse(signs);
      } catch (e) {
        signsData = [];
      }
    }
    if (!Array.isArray(signsData)) {
      signsData = [];
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Create the category
      const categoryQuery = `
        INSERT INTO categories (id, name, industry, icon, description, media, stickerkit_price, standardkit_price, premiumkit_price, is_active)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *;
      `;
      const categoryResult = await client.query(categoryQuery, [
        id,
        name,
        industry,
        icon,
        description,
        JSON.stringify(mediaData),
        stickerkit_price || 1400.16,
        standardkit_price || 1680.19,
        premiumkit_price || 1932.22,
        is_active !== undefined ? is_active : true,
      ]);

      // Create signs if provided
      if (signsData && signsData.length > 0) {
        for (const sign of signsData) {
          const signQuery = `
            INSERT INTO category_signs (category_id, sign_text, size, stickerkit_price, standardkit_price, premiumkit_price, media, is_active)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8);
          `;
          await client.query(signQuery, [
            id,
            sign.sign_text || sign,
            sign.size,
            sign.stickerkit_price || 50.16,
            sign.standardkit_price || 60.19,
            sign.premiumkit_price || 69.22,
            JSON.stringify(sign.media || []),
            sign.is_active !== undefined ? sign.is_active : true,
          ]);
        }
      }

      await client.query('COMMIT');
      res.status(201).json({ success: true, data: categoryResult.rows[0] });
    } catch (error) {
      await client.query('ROLLBACK');
      next(error);
    } finally {
      client.release();
    }
  },

  // --- NEW SIGN MANAGEMENT FUNCTIONS ---

  // 4. Add a single sign to an existing category
  addSignToCategory: async (req, res, next) => {
    const { category_id, sign_text, size, stickerkit_price, standardkit_price, premiumkit_price, media, is_active } = req.body;
    try {
      const query = `
        INSERT INTO category_signs (category_id, sign_text, size, stickerkit_price, standardkit_price, premiumkit_price, media, is_active)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *;
      `;
      const result = await pool.query(query, [
        category_id,
        sign_text,
        size,
        stickerkit_price || 50.16,
        standardkit_price || 60.19,
        premiumkit_price || 69.22,
        JSON.stringify(media || []),
        is_active !== undefined ? is_active : true,
      ]);
      res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
      next(error);
    }
  },

  // 5. Update a category
  updateCategory: async (req, res, next) => {
    const { id } = req.params;
    const {
      name,
      industry,
      icon,
      description,
      media,
      stickerkit_price,
      standardkit_price,
      premiumkit_price,
      is_active,
    } = req.body;

    // Ensure media is in the correct format
    let mediaData = media;
    if (typeof media === "string") {
      try {
        mediaData = JSON.parse(media);
      } catch (e) {
        mediaData = [];
      }
    }
    if (!Array.isArray(mediaData)) {
      mediaData = [];
    }
    // Filter out invalid media items
    mediaData = mediaData.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.type === "string" &&
        typeof item.url === "string" &&
        item.url.trim() !== ""
    );

    try {
      const query = `
        UPDATE categories
        SET name = $2, industry = $3, icon = $4, description = $5, media = $6, stickerkit_price = $7, standardkit_price = $8, premiumkit_price = $9, is_active = $10
        WHERE id = $1
        RETURNING *;
      `;
      const result = await pool.query(query, [
        id,
        name,
        industry,
        icon,
        description,
        JSON.stringify(mediaData),
        parseFloat(stickerkit_price) || 1400.16,
        parseFloat(standardkit_price) || 1680.19,
        parseFloat(premiumkit_price) || 1932.22,
        is_active,
      ]);

      if (result.rowCount === 0)
        return res.status(404).json({ message: "Category not found" });

      res.status(200).json({ success: true, data: result.rows[0] });
    } catch (error) {
      console.error("Update category error:", error);
      next(error);
    }
  },

  // 6. Delete a specific sign by its numeric ID
  deleteSign: async (req, res, next) => {
    const { signId } = req.params;
    try {
      const result = await pool.query(
        "DELETE FROM category_signs WHERE id = $1 RETURNING *",
        [signId]
      );
      if (result.rowCount === 0)
        return res.status(404).json({ message: "Sign not found" });
      res
        .status(200)
        .json({ success: true, message: "Sign deleted successfully" });
    } catch (error) {
      next(error);
    }
  },

  // 7. Update all signs for a category (replace existing signs)
  updateCategorySigns: async (req, res, next) => {
    const { id } = req.params;
    const { signs } = req.body; // Array of sign objects

    try {
      // First, delete all existing signs for this category
      await pool.query("DELETE FROM category_signs WHERE category_id = $1", [id]);

      // Then, insert the new signs
      if (signs && signs.length > 0) {
        for (const sign of signs) {
          const signQuery = `
            INSERT INTO category_signs (category_id, sign_text, size, stickerkit_price, standardkit_price, premiumkit_price, media, is_active)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8);
          `;
          await pool.query(signQuery, [
            id,
            sign.sign_text || sign,
            sign.size,
            sign.stickerkit_price || 50.16,
            sign.standardkit_price || 60.19,
            sign.premiumkit_price || 69.22,
            JSON.stringify(sign.media || []),
            sign.is_active !== undefined ? sign.is_active : true,
          ]);
        }
      }

      res
        .status(200)
        .json({ success: true, message: "Signs updated successfully" });
    } catch (error) {
      next(error);
    }
  },

  // 8. Delete a category
  deleteCategory: async (req, res, next) => {
    const { id } = req.params;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Delete the category (cascade will handle category_signs)
      const result = await client.query(
        "DELETE FROM categories WHERE id = $1 RETURNING *",
        [id]
      );

      if (result.rowCount === 0) {
        await client.query('ROLLBACK');
        return res.status(404).json({ success: false, message: "Category not found" });
      }

      await client.query('COMMIT');
      res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        data: result.rows[0]
      });
    } catch (error) {
      await client.query('ROLLBACK');
      next(error);
    } finally {
      client.release();
    }
  },
};

export default categoryController;
