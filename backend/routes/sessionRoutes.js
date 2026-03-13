// routes/sessionRoutes.js
const express = require("express");
const router = express.Router();
const sessionController = require("../controllers/sessionController");
const isAdminOrTeacher = require("../middleware/isAdminOrTeacher");

// Tạo attendance cho buổi học bình thường hôm nay
router.post("/normal", isAdminOrTeacher, sessionController.createNormalSession);

// Tạo session + attendance cho buổi học bù hoặc nghỉ
router.post("/makeup-off", isAdminOrTeacher, sessionController.createMakeupOrOff);

// Lấy slot trống trong ngày
router.get("/:teacherId/free-slots", isAdminOrTeacher, sessionController.getFreeSlots);

// Lấy danh sách giáo viên rảnh trong khung giờ
router.get("/teachers/available", isAdminOrTeacher, sessionController.getAvailableTeachersController);

module.exports = router;
