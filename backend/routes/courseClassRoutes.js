const express = require("express");
const router = express.Router();
const courseClassController = require("../controllers/courseClassController");
const isAdmin = require("../middleware/isAdmin");
const isAdminOrTeacher = require("../middleware/isAdminOrTeacher");
const authMiddleware = require("../middleware/authMiddleware");
const validateCourseClassInput = require("../middleware/validateCourseClassInput");
// Route tạo lớp học
router.post("/create-classes", isAdmin, validateCourseClassInput, courseClassController.createCourseClass);
router.get("/all-classes", authMiddleware, courseClassController.getAllCourseClasses);
router.get("/detail-classes/:id", isAdminOrTeacher, courseClassController.getCourseById);
router.put("/edit-classes/:id", isAdmin, courseClassController.updateCourseClass);
router.delete("/delete-classes/:id", isAdmin, courseClassController.deleteCourseClass);

module.exports = router;
