// routes/studentUpload.routes.js
const express = require("express");
const multer = require("multer");
const controller = require("../controllers/studentUpload_controller");
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
const isAdminOrTeacher = require("../middleware/isAdminOrTeacher");

router.post("/upload-students/:classId", isAdminOrTeacher, upload.single("file"), controller.uploadStudents);

module.exports = router;
