const express = require("express");
const router = express.Router();
const { addReview, getAllReviews, deleteReview, acceptReview, getNonAcceptedReviews } = require("../controllers/reviewController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

// Review routes
router.post("/", auth, addReview);
router.get("/", getAllReviews);
router.get("/non-accepted", auth, role("admin"), getNonAcceptedReviews);
router.delete("/:id", auth, role("admin"), deleteReview);
router.put("/:id/accept", auth, role("admin"), acceptReview);

module.exports = router;
