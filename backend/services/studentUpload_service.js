const db = require("../config/db");
const { parseStudentExcel } = require("../utils/excelHelper");

exports.handleUpload = async (buffer, classId) => {
    const students = parseStudentExcel(buffer);
    const emails = students.map((s) => s.email?.trim().toLowerCase());

    if (emails.length === 0) {
        // Không có email trong file, trả về danh sách học sinh đã đăng ký
        const [enrolledStudents] = await db.execute(
            `
            SELECT u.id, u.first_name, u.last_name, u.email
            FROM enrollments e
            JOIN users u ON u.id = e.student_id
            WHERE e.class_id = ?
            ORDER BY u.last_name ASC, u.first_name ASC
        `,
            [classId]
        );

        return {
            message: "No emails found in uploaded file.",
            added: 0,
            alreadyExists: [],
            notStudents: [],
            notFound: [],
            totalInFile: 0,
            addedStudentsInfo: enrolledStudents,
        };
    }

    // 1. Truy vấn người dùng theo email
    const placeholders = emails.map(() => "?").join(", ");
    const userSql = `SELECT id, email, user_type FROM users WHERE email IN (${placeholders})`;
    const [usersFound] = await db.execute(userSql, emails);

    // 2. Phân loại user
    const matchedStudents = usersFound.filter((u) => u.user_type === "student");
    const nonStudentUsers = usersFound.filter((u) => u.user_type !== "student");

    const matchedStudentIds = matchedStudents.map((s) => s.id);

    // 3. Kiểm tra những học sinh đã tồn tại trong enrollments
    let existingStudentIds = [];
    if (matchedStudentIds.length > 0) {
        const [existingEnrollments] = await db.execute(
            `
            SELECT student_id FROM enrollments 
            WHERE class_id = ? AND student_id IN (${matchedStudentIds.map(() => "?").join(", ")})
        `,
            [classId, ...matchedStudentIds]
        );
        existingStudentIds = existingEnrollments.map((e) => e.student_id);
    }

    // 4. Lấy danh sách học sinh mới
    const newStudents = matchedStudents.filter((s) => !existingStudentIds.includes(s.id));
    const valuesToInsert = newStudents.map((s) => [s.id, classId]);

    if (valuesToInsert.length > 0) {
        await db.query(`INSERT INTO enrollments (student_id, class_id) VALUES ?`, [valuesToInsert]);
    }

    // 5. Tìm các email không khớp
    const matchedEmails = usersFound.map((u) => u.email.toLowerCase());
    const unmatchedEmails = emails.filter((email) => !matchedEmails.includes(email));

    // 6. Truy vấn lại toàn bộ học sinh đã đăng ký lớp
    const [addedStudentsInfo] = await db.execute(
        `
        SELECT u.id, u.first_name, u.last_name, u.email
        FROM enrollments e
        JOIN users u ON u.id = e.student_id
        WHERE e.class_id = ?
        ORDER BY u.last_name ASC, u.first_name ASC
    `,
        [classId]
    );

    // 7. Trả về kết quả
    return {
        message: "Upload completed",
        added: newStudents.length,
        alreadyExists: existingStudentIds.map((id) => {
            const user = matchedStudents.find((s) => s.id === id);
            return user?.email;
        }),
        notStudents: nonStudentUsers.map((u) => u.email),
        notFound: unmatchedEmails,
        totalInFile: emails.length,
        addedStudentsInfo,
    };
};
