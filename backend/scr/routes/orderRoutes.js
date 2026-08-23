const express = require("express");
const router = express.Router();
const {
  placeOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  cancelOrder
} = require("../controllers/orderController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.post("/", auth, placeOrder);
router.get("/myorders", auth, getMyOrders);
router.get("/:id", auth, getOrderById);
router.put("/:id/cancel", auth, cancelOrder);

// Admin-only routes
router.get("/", auth, role("admin"), getAllOrders);
router.put("/:id/status", auth, role("admin"), updateOrderStatus);
router.delete("/:id", auth, role("admin"), deleteOrder);

module.exports = router;
