import express from "express";
import categoryController from "../controllers/categoryController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

/**
 * @route   GET /api/categories
 * @desc    Get all categories with their associated signs
 */
router.get("/", categoryController.getAllCategories);

/**
 * @route   GET /api/categories/:id
 * @desc    Get a single category by ID
 */
router.get("/:id", categoryController.getCategoryById);

/**
 * @route   POST /api/categories
 * @desc    Create a new category with media upload
 * @access  Admin (logic to be added later)
 */
router.post("/", upload.array('media', 20), categoryController.createCategory);

/**
 * @route   PUT /api/categories/:id
 * @desc    Update a category
 * @access  Admin (logic to be added later)
 */
router.put("/:id", categoryController.updateCategory);

/**
 * @route   POST /api/categories/signs
 * @desc    Add a new sign text to a specific category
 */
router.post("/signs", categoryController.addSignToCategory);

/**
 * @route   DELETE /api/categories/signs/:signId
 * @desc    Delete a specific sign by its unique ID
 */
router.delete("/signs/:signId", categoryController.deleteSign);

/**
 * @route   PUT /api/categories/:id/signs
 * @desc    Update all signs for a category
 */
router.put("/:id/signs", categoryController.updateCategorySigns);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete a category
 * @access  Admin (logic to be added later)
 */
router.delete("/:id", categoryController.deleteCategory);

/**
 * @route   POST /api/categories/upload
 * @desc    Upload images/videos and return the URLs
 */
router.post("/upload", upload.array('media', 20), (req, res) => {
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
