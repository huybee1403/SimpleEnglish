const express = require("express");
const router = express.Router();
const TeacherSalaryController = require("../controllers/teacherSalaryController");
const isAdminOrTeacher = require("../middleware/isAdminOrTeacher");
const isAdmin = require("../middleware/isAdmin");

router.get("/", isAdmin, TeacherSalaryController.getSalaries);
router.get("/export", isAdmin, TeacherSalaryController.exportSalaries);
router.get("/teacher/:teacherId", isAdminOrTeacher, TeacherSalaryController.getSalaryByTeacher);
router.post("/:id/send-code", isAdminOrTeacher, TeacherSalaryController.sendTeachingCode);
router.post("/:id/confirm", isAdminOrTeacher, TeacherSalaryController.confirmTeachingCode);
router.put("/config", isAdmin, TeacherSalaryController.updateSalaryConfig);

module.exports = router;
