import express from "express";
import addonController from "../controllers/addonController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

/**
 * @route   GET /api/addons
 * @desc    Get all addons
 */
router.get("/", addonController.getAllAddons);

/**
 * @route   GET /api/addons/order-bumps
 * @desc    Get order bumps (addons with type='bump')
 */
router.get("/order-bumps", addonController.getOrderBumps);

/**
 * @route   GET /api/addons/:id
 * @desc    Get a single addon by ID
 */
router.get("/:id", addonController.getAddonById);

/**
 * @route   POST /api/addons
 * @desc    Create a new addon with media upload
 */
router.post("/", upload.array('media', 10), addonController.createAddon);

/**
 * @route   PUT /api/addons/:id
 * @desc    Update an addon with media upload
 */
router.put("/:id", upload.array('media', 10), addonController.updateAddon);

/**
 * @route   DELETE /api/addons/:id
 * @desc    Delete an addon
 */
router.delete("/:id", addonController.deleteAddon);

/**
 * @route   POST /api/addons/upload
 * @desc    Upload images/videos for addons and return the URLs
 */
router.post("/upload", upload.array('media', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'No files uploaded' });
  }
  const mediaUrls = req.files.map(file => ({
    type: file.mimetype.startsWith('video/') ? 'video' : 'image',
    url: `/uploads/${file.filename}`
  }));
  res.status(200).json({ success: true, media: mediaUrls });
});

export default router;
