const db = require("../config/db");

// Tạo lớp học mới
const createCourseClass = async (name, description, duration, teacher_id, start_date, end_date, days_of_week, number_of_sessions_per_week, start_time, end_time) => {
    return await db.execute(
        `INSERT INTO course_classes 
        (name, description, duration, teacher_id, start_date, end_date, days_of_week, number_of_sessions_per_week, start_time, end_time) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, description, duration, teacher_id, start_date, end_date, days_of_week, number_of_sessions_per_week, start_time, end_time]
    );
};

// Lấy tất cả lớp học
const getAllCourseClassesByUser = async (user) => {
    let sql = `
        SELECT 
            course_classes.*, 
            users.first_name AS teacher_first_name, 
            users.last_name AS teacher_last_name, 
            users.email AS teacher_email
        FROM 
            course_classes
        LEFT JOIN 
            users ON course_classes.teacher_id = users.id
    `;

    if (user.type === "teacher") {
        sql += ` WHERE course_classes.teacher_id = ?`;
        const [rows] = await db.execute(sql, [user.id]);
        return rows;
    } else if (user.type === "student") {
        sql = `
            SELECT 
                cc.*, 
                u.first_name AS teacher_first_name,
                u.last_name AS teacher_last_name,
                u.email AS teacher_email
            FROM 
                course_classes cc
            JOIN 
                enrollments e ON cc.id = e.class_id
            LEFT JOIN 
                users u ON cc.teacher_id = u.id
            WHERE e.student_id = ?
        `;
        const [rows] = await db.execute(sql, [user.id]);
        return rows;
    } else {
        // admin hoặc các role khác
        const [rows] = await db.execute(sql);
        return rows;
    }
};

const getCourseById = async (id) => {
    // 1️⃣ Lấy thông tin lớp
    const [classRows] = await db.execute(
        `
        SELECT 
            course_classes.*, 
            users.first_name AS teacher_first_name, 
            users.last_name AS teacher_last_name, 
            users.email AS teacher_email
        FROM course_classes
        LEFT JOIN users ON course_classes.teacher_id = users.id
        WHERE course_classes.id = ?
        `,
        [id]
    );

    if (classRows.length === 0) return null;
    const classInfo = classRows[0];

    // 2️⃣ Lấy danh sách học sinh
    const [studentRows] = await db.execute(
        `
        SELECT u.id, u.first_name, u.last_name, u.email
        FROM enrollments e
        JOIN users u ON u.id = e.student_id
        WHERE e.class_id = ?
        ORDER BY u.last_name ASC, u.first_name ASC
        `,
        [id]
    );

    // 3️⃣ Lấy danh sách buổi học + điểm danh + is_canceled + start_time + end_time
    const [sessionRows] = await db.execute(
        `
        SELECT 
            cs.id AS session_id,
            cs.session_date,
            cs.topic,
            cs.start_time,           -- ✅ thêm start_time
            cs.end_time,             -- ✅ thêm end_time
            cs.is_makeup,
            cs.is_canceled,          
            cs.substitute_teacher_id,
            a.student_id,
            a.status
        FROM class_sessions cs
        LEFT JOIN attendance a ON a.session_id = cs.id
        WHERE cs.class_id = ?
        ORDER BY cs.session_date ASC
        `,
        [id]
    );

    // 4️⃣ Gom nhóm session + attendance
    const sessionMap = {};
    for (const row of sessionRows) {
        const sessionId = row.session_id;
        if (!sessionMap[sessionId]) {
            sessionMap[sessionId] = {
                id: sessionId,
                session_date: row.session_date,
                topic: row.topic,
                start_time: row.start_time, // ✅ thêm start_time
                end_time: row.end_time, // ✅ thêm end_time
                is_makeup: !!row.is_makeup,
                is_canceled: !!row.is_canceled,
                substitute_teacher_id: row.substitute_teacher_id,
                attendances: [],
            };
        }
        if (row.student_id) {
            sessionMap[sessionId].attendances.push({
                student_id: row.student_id,
                status: row.status,
            });
        }
    }

    return {
        ...classInfo,
        students: studentRows,
        sessions: Object.values(sessionMap),
    };
};

// Cập nhật lớp học
const updateCourseClass = async (id, updatedData) => {
    const { name, description, duration, teacher_id, start_date, end_date, days_of_week, number_of_sessions_per_week, start_time, end_time } = updatedData;

    // 🔹 Cập nhật bảng course_classes
    await db.execute(
        `UPDATE course_classes SET 
            name = ?, 
            description = ?, 
            duration = ?, 
            teacher_id = ?, 
            start_date = ?, 
            end_date = ?, 
            days_of_week = ?, 
            number_of_sessions_per_week = ?, 
            start_time = ?, 
            end_time = ?
        WHERE id = ?`,
        [name, description, duration, teacher_id, start_date, end_date, days_of_week, number_of_sessions_per_week, start_time, end_time, id]
    );

    // 🔹 Nếu có cập nhật giờ bắt đầu / kết thúc → đồng bộ với class_sessions
    if (start_time || end_time) {
        await db.execute(
            `UPDATE class_sessions 
             SET start_time = ?, end_time = ? 
             WHERE class_id = ?`,
            [start_time, end_time, id]
        );
    }
};

// Xoá lớp học + dữ liệu liên quan
const deleteCourseClass = async (id) => {
    // 1. Xoá attendance
    await db.execute(`DELETE FROM attendance WHERE session_id IN (SELECT id FROM class_sessions WHERE class_id = ?)`, [id]);

    // 2. Xoá class_sessions
    await db.execute(`DELETE FROM class_sessions WHERE class_id = ?`, [id]);

    // 3. Xoá enrollments
    await db.execute(`DELETE FROM enrollments WHERE class_id = ?`, [id]);

    // 4. Xoá lớp học
    await db.execute(`DELETE FROM course_classes WHERE id = ?`, [id]);
};

module.exports = {
    createCourseClass,
    getAllCourseClassesByUser,
    getCourseById,
    updateCourseClass, // export mới
    deleteCourseClass, // export mới
};
