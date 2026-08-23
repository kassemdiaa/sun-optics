const express = require("express");
const router = express.Router();
const { blockUser, unblockUser, upgradeToAdmin, downgradeToCustomer, statistics, getBestSellers, getAllUsers, getSettings, updateSettings } = require("../controllers/adminController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// Admin routes to block/unblock/upgrade a user, get statistics & best sellers
router.get("/users", auth, role("admin"), getAllUsers);
router.put("/users/:id/block", auth, role("admin"), blockUser);
router.put("/users/:id/unblock", auth, role("admin"), unblockUser);
router.put("/users/:id/upgrade", auth, role("admin"), upgradeToAdmin);
router.put("/users/:id/downgrade", auth, role("admin"), downgradeToCustomer);
router.get("/statistics", auth, role("admin"), statistics);
router.get("/bestsellers", auth, role("admin"), getBestSellers);
router.get("/settings", auth, role("admin"), getSettings);
router.put("/settings", auth, role("admin"), updateSettings);

module.exports = router;
