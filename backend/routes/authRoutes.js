const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", auth.register); // Đăng ký
router.post("/login", auth.login); // Đăng nhập
router.post("/request-reset", auth.requestReset); // Yêu cầu reset mật khẩu
router.post("/reset-password", auth.resetPassword); // Reset mật khẩu
router.post("/complete-profile", authMiddleware, auth.completeProfile); // Hoàn thiện hồ sơ
router.post("/heartbeat", authMiddleware, auth.heartbeat);
router.post("/logout", authMiddleware, auth.logout);

module.exports = router;
