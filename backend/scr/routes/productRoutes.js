const express = require("express");
const router = express.Router();
const { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productsCotrollers");
const auth = require("../middlewares/authMiddleware")
const role=require("../middlewares/roleMiddleware")
const upload=require("../middlewares/uploadsMiddleware")

router.post("/",auth,role("admin"),upload.single("image"), addProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id",auth,role("admin"),upload.single("image"), updateProduct);
router.delete("/:id",auth,role("admin"), deleteProduct);

module.exports = router;