const express = require("express");
const router = express.Router();
const {
  addCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.post("/", auth, role("admin"), addCategory);
router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.put("/:id", auth, role("admin"), updateCategory);
router.delete("/:id", auth, role("admin"), deleteCategory);

module.exports = router;
