import db from "../config/db.js";

const addonController = {
  // 1. Get All Addons
  getAllAddons: async (req, res, next) => {
    try {
      const query = `
        SELECT
          id,
          name,
          price,
          stock,
          type,
          stockStatus as "stockStatus",
          isactive as "isActive",
          media,
          created_at as "createdAt",
          updated_at as "updatedAt"
        FROM addons
        ORDER BY created_at DESC;
      `;
      const result = await db.query(query);
      res.status(200).json(result.rows);
    } catch (error) {
      next(error);
    }
  },

  // 2. Get Single Addon
  getAddonById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const query = `
        SELECT
          id,
          name,
          price,
          stock,
          type,
          stockStatus as "stockStatus",
          isactive as "isActive",
          media,
          created_at as "createdAt",
          updated_at as "updatedAt"
        FROM addons
        WHERE id = $1;
      `;
      const result = await db.query(query, [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Addon not found' });
      }

      res.status(200).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  },

  // 3. Create Addon
  createAddon: async (req, res, next) => {
    try {
      const { name, price, stock, type, stockStatus, isActive, media } = req.body;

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

      // Also handle media from uploaded files if present
      if (req.files && req.files.length > 0) {
        const uploadedMedia = req.files.map((file) => ({
          type: file.mimetype.startsWith("video/") ? "video" : "image",
          url: `/uploads/${file.filename}`,
        }));
        mediaData = [...mediaData, ...uploadedMedia];
      }

      // Determine stockStatus based on stock level if not provided
      let finalStockStatus = stockStatus;
      if (!finalStockStatus) {
        if (stock > 150) finalStockStatus = 'in_stock';
        else if (stock > 100) finalStockStatus = 'medium';
        else finalStockStatus = 'low_stock';
      }

      const query = `
        INSERT INTO addons (name, price, stock, type, stockStatus, isActive, media)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *;
      `;
      const result = await db.query(query, [name, price, stock, type, finalStockStatus, isActive !== undefined ? isActive : true, JSON.stringify(mediaData)]);

      res.status(201).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  },

  // 4. Update Addon
  updateAddon: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name, price, stock, type, stockStatus, isActive, media } = req.body;
      console.log("Update addon request:", { id, name, price, stock, type, stockStatus, isActive, media });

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

      // Also handle media from uploaded files if present
      if (req.files && req.files.length > 0) {
        const uploadedMedia = req.files.map((file) => ({
          type: file.mimetype.startsWith("video/") ? "video" : "image",
          url: `/uploads/${file.filename}`,
        }));
        mediaData = [...mediaData, ...uploadedMedia];
      }

      // Determine stockStatus based on stock level if not provided
      let finalStockStatus = stockStatus;
      if (!finalStockStatus) {
        if (stock > 150) finalStockStatus = 'in_stock';
        else if (stock > 100) finalStockStatus = 'medium';
        else finalStockStatus = 'low_stock';
      }

      const updateQuery = `
        UPDATE addons
        SET name = $1, price = $2, stock = $3, type = $4, stockstatus = $5, isactive = $6, media = $7, updated_at = NOW()
        WHERE id = $8;
      `;
      await db.query(updateQuery, [name, price, stock, type, finalStockStatus, isActive !== undefined ? isActive : true, JSON.stringify(mediaData), id]);

      // Fetch the updated record with proper aliases
      const selectQuery = `
        SELECT
          id,
          name,
          price,
          stock,
          type,
          stockStatus as "stockStatus",
          isactive as "isActive",
          media,
          created_at as "createdAt",
          updated_at as "updatedAt"
        FROM addons
        WHERE id = $1;
      `;
      const result = await db.query(selectQuery, [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Addon not found' });
      }

      res.status(200).json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  },

  // 5. Get Order Bumps (addons with type='bump')
  getOrderBumps: async (req, res, next) => {
    try {
      const query = `
        SELECT
          id,
          name,
          price
        FROM addons
        WHERE type = 'bump' AND isactive = true
        ORDER BY created_at DESC;
      `;
      const result = await db.query(query);

      // Map the data to match frontend expected format
      const orderBumps = result.rows.map(addon => {
        let id = '';
        if (addon.name === 'Heavy Duty Tape') {
          id = 'heavyDutyTape';
        } else if (addon.name === 'Extra Door Hangers') {
          id = 'extraDoorHangers';
        } else {
          // Fallback for other names: convert to camelCase
          id = addon.name.toLowerCase().replace(/\s+/g, '').replace(/([a-z])([A-Z])/g, '$1$2');
        }
        return {
          id,
          name: addon.name,
          price: parseFloat(addon.price)
        };
      });

      res.status(200).json(orderBumps);
    } catch (error) {
      next(error);
    }
  },

  // 6. Delete Addon
  deleteAddon: async (req, res, next) => {
    try {
      const { id } = req.params;
      const result = await db.query('DELETE FROM addons WHERE id = $1 RETURNING *;', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Addon not found' });
      }

      res.status(200).json({ message: 'Addon deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
};

export default addonController;
