const express = require("express");
const router = express.Router();
const AttendanceController = require("../controllers/attendanceController");
const isAdminOrTeacher = require("../middleware/isAdminOrTeacher");

// Ghi nhận điểm danh (tạo mới hoặc cập nhật)
router.post("/", isAdminOrTeacher, AttendanceController.markAttendance);

// Lấy danh sách điểm danh theo sessionId
router.get("/session/:sessionId", isAdminOrTeacher, AttendanceController.getAttendanceBySession);

// Lịch sử điểm danh của học sinh trong lớp
router.get("/student/:studentId/class/:classId", isAdminOrTeacher, AttendanceController.getStudentAttendanceInClass);

// Cập nhật trạng thái điểm danh (present, absent, late, excused)
router.put("/update", isAdminOrTeacher, AttendanceController.updateAttendanceStatus);

module.exports = router;
