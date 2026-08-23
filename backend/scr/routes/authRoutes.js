const express = require("express");
const router = express.Router();
const {
    login,
    register,
    logout,
    forgetPassword,
    resetPassword,
    requestOTP,
    verifayEmail
} = require("../controllers/authController");
const auth = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/logout", auth, logout);
router.post("/forget-password", forgetPassword);
router.post("/reset-password", auth, resetPassword);
router.post("/request-otp", requestOTP);
router.post("/verify-email", verifayEmail);

module.exports = router;