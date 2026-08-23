const Review = require("../models/reviewModel");

// 1. Add a new Review
async function addReview(req, res) {
  try {
    const { comment } = req.body;
    if (!comment) {
      return res.status(400).json({ message: "Comment is required" });
    }

    const review = await Review.create({
      user: req.user.id,
      comment
    });

    // Populate user info before returning response
    const populatedReview = await Review.findById(review._id).populate("user", "name email");

    res.status(201).json(populatedReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 2. Get All Reviews
async function getAllReviews(req, res) {
  try {
    const reviews = await Review.find({ isAccepted: true })
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 3. Delete Review (Admin Only)
async function deleteReview(req, res) {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 4. Accept Review (Admin Only)
async function acceptReview(req, res) {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    review.isAccepted = true;
    const updatedReview = await review.save();
    res.json({
      message: "Review accepted successfully",
      review: updatedReview
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 5. Get All Non-Accepted Reviews
async function getNonAcceptedReviews(req, res) {
  try {
    const reviews = await Review.find({ isAccepted: false })
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = {
  addReview,
  getAllReviews,
  deleteReview,
  acceptReview,
  getNonAcceptedReviews
};
