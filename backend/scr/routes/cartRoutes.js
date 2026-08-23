const express = require("express");
const router = express.Router();
const {
  showMyCart,
  addProductToCart,
  removeProductFromCart,
  showCartByUserId,
  clearMyCart,
  incrementCartItem,
  decrementCartItem
} = require("../controllers/cartController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.get("/", auth, showMyCart);
router.post("/", auth, addProductToCart);
router.delete("/:productId", auth, removeProductFromCart);
router.delete("/", auth, clearMyCart);
router.put("/:productId/increment", auth, incrementCartItem);
router.put("/:productId/decrement", auth, decrementCartItem);

// Admin-only route to view any user's cart
router.get("/user/:userId", auth, role("admin"), showCartByUserId);

module.exports = router;
