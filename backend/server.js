const express = require("express");
const cors = require("cors");
require("dotenv").config();

const path = require("path");
const app = express();

// 🔽 Thêm dòng này để kích hoạt cập nhật trạng thái lớp học
require("./cron/updateClassStatus");
require("./services/todayClassNotificationService");

//config image url
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//config req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//config cors
app.use(cors());

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const courseClassRoutes = require("./routes/courseClassRoutes");
const studentUpload = require("./routes/studentUpload_routes");
const sessionRoutes = require("./routes/sessionRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const classRoutes = require("./routes/classRoutes");
const teacherSalaryRoutes = require("./routes/teacherSalaryRoutes");
const noficationRoutes = require("./routes/noficationRoutes");

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/courses", courseClassRoutes);
app.use("/studentUploads", studentUpload);
app.use("/attendance", attendanceRoutes);
app.use("/sessions", sessionRoutes);
app.use("/classes", classRoutes);
app.use("/teacher-salaries", teacherSalaryRoutes);
app.use("/nofication", noficationRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
