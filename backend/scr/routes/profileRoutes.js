const express = require("express");
const router = express.Router();
const { viewMyProfile, updateProfile } = require("../controllers/profileController");
const auth = require("../middlewares/authMiddleware");

router.get("/", auth, viewMyProfile);
router.put("/", auth, updateProfile);

module.exports = router;
