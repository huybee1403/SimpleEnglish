const courseClassModel = require("../models/courseClassModel");
const courseClassService = require("../services/courseClassService.js");
const { notifyAdmin, notifyUser } = require("../services/noficationService.js");

// ✅ Tạo lớp học mới (gọi service để tự sinh buổi học, tính end_date, kiểm tra trùng lịch)
exports.createCourseClass = async (req, res) => {
    try {
        const { name, description, duration, teacher_id, start_date, days_of_week, number_of_sessions_per_week, start_time, end_time } = req.body;

        // 🔹 Kiểm tra thông tin bắt buộc
        if (!name || !teacher_id || !start_date || !days_of_week || !duration) {
            return res.status(400).json({ message: "Thiếu thông tin bắt buộc để tạo lớp học" });
        }

        // 🔹 Chuẩn hóa dữ liệu ngày
        const startDate = new Date(start_date);
        if (isNaN(startDate)) {
            return res.status(400).json({ message: "Ngày bắt đầu không hợp lệ" });
        }

        // 🔹 Gọi service để tạo lớp học + sinh buổi học
        const result = await courseClassService.createCourseClassService({
            name,
            description: description || null,
            duration: parseInt(duration),
            teacher_id: parseInt(teacher_id),
            start_date,
            days_of_week,
            number_of_sessions_per_week: number_of_sessions_per_week ? parseInt(number_of_sessions_per_week) : 3,
            start_time: start_time || "08:00:00",
            end_time: end_time || "10:00:00",
        });

        const classId = result.class_id;

        // 🔔 Admin
        await notifyAdmin({
            type: "class_created",
            title: "📢 Lớp Học Mới Được Tạo",
            message: `Lớp "${name}" đã được tạo và phân công giáo viên.`,
            related_id: classId,
        });

        // 🔔 Giáo viên
        await notifyUser({
            user_id: teacher_id,
            type: "class_created",
            title: "🎓 Bạn Được Phân Công Lớp Học Mới",
            message: `Bạn đã được phân công giảng dạy lớp "${name}".`,
            related_id: classId,
        });

        return res.status(200).json(result);
    } catch (error) {
        console.error("❌ Lỗi khi tạo lớp học:", error);
        return res.status(500).json({ message: "Không thể tạo lớp học", error: error.message });
    }
};

// Lấy tất cả lớp học (với phân quyền: admin xem tất cả, giáo viên chỉ xem lớp mình dạy, học viên chỉ xem lớp mình tham gia)
exports.getAllCourseClasses = async (req, res) => {
    try {
        const user = req.user; // Giả sử req.user đã có id và role
        const courses = await courseClassModel.getAllCourseClassesByUser(user);
        res.status(200).json(courses);
    } catch (error) {
        console.error("Lỗi khi lấy danh sách lớp học:", error);
        res.status(500).json({ message: "Không thể lấy danh sách lớp học" });
    }
};

// Lấy thông tin lớp học theo ID
exports.getCourseById = async (req, res) => {
    const courseId = req.params.id;

    try {
        const course = await courseClassModel.getCourseById(courseId);

        if (!course) {
            return res.status(404).json({ message: "Không tìm thấy lớp học" });
        }

        res.status(200).json(course);
    } catch (error) {
        console.error("Lỗi khi lấy thông tin lớp học:", error);
        res.status(500).json({ message: "Lỗi máy chủ" });
    }
};

// Cập nhật lớp học
exports.updateCourseClass = async (req, res) => {
    const courseId = req.params.id;
    const updatedData = req.body;

    try {
        await courseClassModel.updateCourseClass(courseId, updatedData);
        res.status(200).json({ message: "Cập nhật lớp học thành công" });
    } catch (error) {
        console.error("Lỗi khi cập nhật lớp học:", error);
        res.status(500).json({ message: "Không thể cập nhật lớp học" });
    }
};

// Xoá lớp học
exports.deleteCourseClass = async (req, res) => {
    const courseId = req.params.id;

    try {
        await courseClassModel.deleteCourseClass(courseId);
        res.status(200).json({ message: "Xoá lớp học thành công" });
    } catch (error) {
        console.error("Lỗi khi xoá lớp học:", error);
        res.status(500).json({ message: "Không thể xoá lớp học" });
    }
};
