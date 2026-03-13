const AttendanceService = require("../services/attendanceService");

// Ghi nhận điểm danh (tạo mới hoặc cập nhật nếu đã tồn tại)
exports.markAttendance = async (req, res) => {
    const { sessionId, studentId, status } = req.body;

    try {
        const result = await AttendanceService.markAttendance(sessionId, studentId, status);
        res.status(200).json(result);
    } catch (error) {
        console.error("Lỗi khi ghi nhận điểm danh:", error);
        res.status(500).json({ message: "Lỗi máy chủ khi cập nhật điểm danh" });
    }
};

// Lấy điểm danh của tất cả học sinh trong 1 buổi học
exports.getAttendanceBySession = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const rows = await AttendanceService.getAttendanceBySession(sessionId);
        res.status(200).json(rows);
    } catch (error) {
        console.error("Lỗi khi lấy điểm danh:", error);
        res.status(500).json({ message: "Không thể lấy danh sách điểm danh" });
    }
};

// Lấy lịch sử điểm danh của 1 học sinh trong lớp
exports.getStudentAttendanceInClass = async (req, res) => {
    try {
        const { studentId, classId } = req.params;
        const rows = await AttendanceService.getStudentAttendanceInClass(studentId, classId);
        res.status(200).json(rows);
    } catch (error) {
        console.error("Lỗi khi lấy điểm danh học sinh:", error);
        res.status(500).json({ message: "Không thể lấy lịch sử điểm danh học sinh" });
    }
};

// Cập nhật trạng thái điểm danh
exports.updateAttendanceStatus = async (req, res) => {
    const { sessionId, studentId, status } = req.body;
    console.log("Dữ liệu nhận được:", req.body);

    if (!sessionId || !studentId || !status) {
        return res.status(400).json({ message: "Thiếu thông tin sessionId, studentId hoặc trạng thái" });
    }

    const allowedStatuses = ["present", "absent", "HUY", "excused"];
    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ message: "Trạng thái không hợp lệ" });
    }

    try {
        const result = await AttendanceService.updateAttendanceStatus(sessionId, studentId, status);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Không tìm thấy bản ghi điểm danh để cập nhật" });
        }
        res.status(200).json({ message: "Cập nhật trạng thái điểm danh thành công" });
    } catch (error) {
        console.error("Lỗi khi cập nhật trạng thái điểm danh:", error);
        res.status(500).json({ message: "Lỗi máy chủ khi cập nhật trạng thái điểm danh" });
    }
};
