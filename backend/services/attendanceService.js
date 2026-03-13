const AttendanceModel = require("../models/attendanceModel");

const AttendanceService = {
    // Đánh dấu điểm danh (insert/update)
    markAttendance: async (sessionId, studentId, status) => {
        if (sessionId == null || studentId == null || !status) {
            throw new Error("Missing or invalid parameters for markAttendance");
        }

        await AttendanceModel.markAttendance(sessionId, studentId, status);
        return { message: "Attendance marked successfully" };
    },

    // Lấy điểm danh theo buổi học
    getAttendanceBySession: async (sessionId) => {
        if (!sessionId) {
            throw new Error("Missing sessionId");
        }

        const [rows] = await AttendanceModel.getAttendanceBySession(sessionId);
        return rows;
    },

    // Lịch sử điểm danh học sinh trong lớp
    getStudentAttendanceInClass: async (studentId, classId) => {
        if (!studentId || !classId) {
            throw new Error("Missing studentId or classId");
        }

        const [rows] = await AttendanceModel.getStudentAttendanceInClass(studentId, classId);
        return rows;
    },

    // Cập nhật trạng thái (hoặc xoá nếu "HUY")
    updateAttendanceStatus: async (sessionId, studentId, status) => {
        if (!sessionId || !studentId || !status) {
            throw new Error("Missing parameters for updateAttendanceStatus");
        }

        if (status === "HUY") {
            const [result] = await AttendanceModel.deleteAttendance(sessionId, studentId);
            return result;
        } else {
            const [result] = await AttendanceModel.updateAttendanceStatus(sessionId, studentId, status);
            return result;
        }
    },
};

module.exports = AttendanceService;
