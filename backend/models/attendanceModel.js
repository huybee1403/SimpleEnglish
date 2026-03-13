const db = require("../config/db");

const AttendanceModel = {
    // Ghi hoặc cập nhật trạng thái điểm danh
    markAttendance: (sessionId, studentId, status) => {
        const query = `
            INSERT INTO attendance (session_id, student_id, status)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE status = VALUES(status)
        `;
        return db.execute(query, [sessionId, studentId, status]);
    },

    // Lấy điểm danh theo session (buổi học)
    getAttendanceBySession: (sessionId) => {
        const query = `
        SELECT 
            a.*, 
            u.first_name, u.last_name,
            cs.session_date, cs.topic,
            cs.is_makeup, 
            cs.substitute_teacher_id,
            t.first_name AS substitute_first_name,
            t.last_name AS substitute_last_name
        FROM attendance a
        JOIN users u ON u.id = a.student_id
        JOIN class_sessions cs ON cs.id = a.session_id
        LEFT JOIN users t ON t.id = cs.substitute_teacher_id
        WHERE a.session_id = ?
    `;
        return db.execute(query, [sessionId]);
    },

    // Lấy lịch sử điểm danh của 1 học sinh trong lớp
    getStudentAttendanceInClass: (studentId, classId) => {
        const query = `
            SELECT cs.session_date, a.status
            FROM class_sessions cs
            LEFT JOIN attendance a ON a.session_id = cs.id AND a.student_id = ?
            WHERE cs.class_id = ?
            ORDER BY cs.session_date ASC
        `;
        return db.execute(query, [studentId, classId]);
    },

    // Cập nhật trạng thái điểm danh
    updateAttendanceStatus: (sessionId, studentId, status) => {
        const query = `
            UPDATE attendance
            SET status = ?
            WHERE session_id = ? AND student_id = ?
        `;
        return db.execute(query, [status, sessionId, studentId]);
    },

    // Xoá trạng thái điểm danh (HUỶ)
    deleteAttendance: (sessionId, studentId) => {
        const query = `
            DELETE FROM attendance
            WHERE session_id = ? AND student_id = ?
        `;
        return db.execute(query, [sessionId, studentId]);
    },
};

module.exports = AttendanceModel;
