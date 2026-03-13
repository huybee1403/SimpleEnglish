const db = require("../config/db");

/**
 * 🔹 Lấy danh sách lớp học kèm session + học viên
 *      - Giáo viên sẽ thấy lớp dạy chính hoặc lớp dạy thay
 * @param {Object} options
 * @param {String|null} options.date - lọc theo ngày (YYYY-MM-DD)
 * @param {Number|null} options.teacherId - chỉ lấy lớp của giáo viên này
 * @param {Number|null} options.studentId - chỉ lấy lớp học viên đang học
 * @param {String|null} options.role - 'admin' | 'teacher' | 'student'
 */
async function getClasses({ date = null, teacherId = null, studentId = null, role = "admin" } = {}) {
    try {
        let query = `
            SELECT 
                c.id AS class_id,
                c.name AS class_name,
                c.description,
                c.duration,
                c.start_date,
                c.end_date,
                c.status,
                c.days_of_week,
                CONCAT(u.first_name, ' ', u.last_name) AS teacher_name,
                u.email AS teacher_email,
                (SELECT COUNT(*) FROM enrollments e WHERE e.class_id = c.id) AS total_students,
                (SELECT COUNT(*) FROM class_sessions cs WHERE cs.class_id = c.id) AS total_sessions
            FROM course_classes c
            JOIN users u ON c.teacher_id = u.id
            WHERE 1=1
        `;

        const params = [];

        if (role === "teacher" && teacherId) {
            if (date) {
                query += ` AND (c.teacher_id = ? OR EXISTS (
            SELECT 1 FROM class_sessions cs
            WHERE cs.class_id = c.id 
              AND cs.substitute_teacher_id = ? 
              AND cs.session_date = ?
        )) `;
                params.push(teacherId, teacherId, date);
            } else {
                query += ` AND (c.teacher_id = ? OR EXISTS (
            SELECT 1 FROM class_sessions cs
            WHERE cs.class_id = c.id 
              AND cs.substitute_teacher_id = ?
        )) `;
                params.push(teacherId, teacherId);
            }
        }

        if (role === "student" && studentId) {
            query += ` AND c.id IN (SELECT e.class_id FROM enrollments e WHERE e.student_id = ?) `;
            params.push(studentId);
        }

        // 🔹 Filter theo date (chỉ lấy lớp có session trong ngày đó)
        if (date) {
            query += ` AND EXISTS (
                SELECT 1 FROM class_sessions cs 
                WHERE cs.class_id = c.id AND cs.session_date = ?
            )`;
            params.push(date);
        }

        query += ` ORDER BY c.created_at DESC `;
        const [classes] = await db.execute(query, params);

        if (classes.length === 0) return [];

        // 🔹 Lấy học viên + session cho từng lớp
        for (const cls of classes) {
            // Lấy session
            const [sessions] = await db.execute(
                `
                SELECT 
                    cs.id AS session_id,
                    cs.topic,
                    cs.session_date,
                    cs.start_time,
                    cs.end_time,
                    cs.is_makeup,
                    cs.is_canceled,
                    cs.substitute_teacher_id,
                    CONCAT(st.first_name, ' ', st.last_name) AS substitute_teacher_name,
                    st.email AS substitute_teacher_email
                FROM class_sessions cs
                LEFT JOIN users st ON cs.substitute_teacher_id = st.id
                WHERE cs.class_id = ?
                ${date ? "AND cs.session_date = ?" : ""}
                ORDER BY cs.session_date ASC, cs.start_time ASC
                `,
                date ? [cls.class_id, date] : [cls.class_id]
            );

            cls.sessions = sessions.map((s) => ({
                ...s,
                is_makeup: !!s.is_makeup,
                is_canceled: !!s.is_canceled,
            }));
        }

        return classes;
    } catch (error) {
        console.error("❌ Error in getClasses:", error);
        throw error;
    }
}

module.exports = {
    getClasses,
};
