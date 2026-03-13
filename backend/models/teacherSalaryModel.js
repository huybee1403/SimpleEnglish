const db = require("../config/db");

const getAllSalaries = async (month, year) => {
    const [rows] = await db.execute(
        `
        SELECT 
            ts.*, 
            u.first_name, 
            u.last_name,
            CONCAT(u.first_name, ' ', u.last_name) AS teacher_name
        FROM teacher_salaries ts
        INNER JOIN users u ON u.id = ts.teacher_id
        WHERE ts.month = ? AND ts.year = ?
        ORDER BY u.first_name, u.last_name
        `,
        [month, year]
    );

    return rows;
};

const getAllSalariesForExcel = async (month, year) => {
    const [rows] = await db.execute(
        `
        SELECT 
            ts.teacher_id,
            u.first_name,
            u.last_name,
            CONCAT(u.first_name, ' ', u.last_name) AS teacher_name,

            c.id AS class_id,
            c.name AS class_name,

            COUNT(
                CASE 
                    WHEN cs.confirmed = 1 
                     AND cs.is_makeup = 0 
                     AND cs.substitute_teacher_id IS NULL 
                    THEN 1 
                END
            ) AS total_sessions,

            COUNT(
                CASE 
                    WHEN cs.confirmed = 1 
                     AND cs.is_makeup = 1 
                    THEN 1 
                END
            ) AS total_makeup_sessions,

            COUNT(
                CASE 
                    WHEN cs.confirmed = 1 
                     AND cs.substitute_teacher_id IS NOT NULL 
                    THEN 1 
                END
            ) AS total_substitute_sessions,

            ts.rate_per_session,
            ts.makeup_coefficient,
            ts.substitute_coefficient

        FROM teacher_salaries ts
        INNER JOIN users u ON u.id = ts.teacher_id

        INNER JOIN course_classes c 
            ON c.teacher_id = ts.teacher_id

        INNER JOIN class_sessions cs 
            ON cs.class_id = c.id
            AND MONTH(cs.session_date) = ?
            AND YEAR(cs.session_date) = ?
            AND cs.is_canceled = 0

        WHERE ts.month = ? AND ts.year = ?

        GROUP BY ts.teacher_id, c.id
        ORDER BY u.first_name, u.last_name, c.name
        `,
        [month, year, month, year]
    );

    const teachersMap = {};

    rows.forEach((r) => {
        const rate = Number(r.rate_per_session);
        const makeupCoef = Number(r.makeup_coefficient);
        const subCoef = Number(r.substitute_coefficient);

        const totalSalary = r.total_sessions * rate + r.total_makeup_sessions * rate * makeupCoef + r.total_substitute_sessions * rate * subCoef;

        if (!teachersMap[r.teacher_id]) {
            teachersMap[r.teacher_id] = {
                teacher_id: r.teacher_id,
                teacher_name: r.teacher_name,
                classes: [],
                total_salary: 0,
            };
        }

        teachersMap[r.teacher_id].classes.push({
            class_id: r.class_id,
            class_name: r.class_name,
            total_sessions: r.total_sessions,
            total_makeup_sessions: r.total_makeup_sessions,
            total_substitute_sessions: r.total_substitute_sessions,
            salary_per_session: rate,
            makeup_coefficient: makeupCoef,
            substitute_coefficient: subCoef,
            total_salary: totalSalary,
        });

        teachersMap[r.teacher_id].total_salary += totalSalary;
    });

    return Object.values(teachersMap);
};

const getByTeacher = async (teacherId, month, year) => {
    // 1) Lấy record teacher_salaries
    const [salaryRows] = await db.execute(
        `SELECT * FROM teacher_salaries 
         WHERE teacher_id=? AND month=? AND year=?`,
        [teacherId, month, year]
    );

    if (salaryRows.length === 0) return null;

    const salary = salaryRows[0];

    // 2) Lấy thông tin giáo viên
    const [userRows] = await db.execute(
        `SELECT first_name, last_name 
         FROM users 
         WHERE id=?`,
        [teacherId]
    );

    const teacher = userRows[0];

    // 3) Lấy tất cả session của giáo viên theo tháng
    const [sessions] = await db.execute(
        `
        SELECT
            cs.id AS session_id,
            cs.class_id,
            cs.session_date,
            cs.is_makeup,
            cs.substitute_teacher_id,
            cc.name AS class_name,
            cc.teacher_id AS main_teacher_id
        FROM class_sessions cs
        JOIN course_classes cc ON cc.id = cs.class_id
        WHERE 
            (
                cc.teacher_id = ?          -- giáo viên chính
                OR cs.substitute_teacher_id = ?  -- giáo viên dạy thay
            )
            AND cs.confirmed = 1
            AND (cs.is_canceled IS NULL OR cs.is_canceled = 0)
            AND MONTH(CONVERT_TZ(cs.session_date, '+00:00', '+07:00')) = ?
            AND YEAR(CONVERT_TZ(cs.session_date, '+00:00', '+07:00')) = ?
        ORDER BY cs.class_id ASC, cs.session_date ASC
        `,
        [teacherId, teacherId, month, year]
    );

    // 4) Gom từng class
    const classes = {};

    sessions.forEach((s) => {
        const classId = s.class_id;

        if (!classes[classId]) {
            classes[classId] = {
                class_id: classId,
                class_name: s.class_name,
                total_sessions: 0,
                total_makeup_sessions: 0,
                total_substitute_sessions: 0,
            };
        }

        const isMakeup = s.is_makeup === 1;
        const isSub = s.substitute_teacher_id === teacherId;
        const isMain = s.main_teacher_id === teacherId;

        // Trường hợp dạy thay
        if (isSub) {
            classes[classId].total_substitute_sessions++;
            return;
        }

        // Trường hợp buổi bù (chỉ tính cho giáo viên chính)
        if (isMakeup && isMain) {
            classes[classId].total_makeup_sessions++;
            return;
        }

        // Trường hợp buổi dạy bình thường
        if (!isMakeup && isMain) {
            classes[classId].total_sessions++;
        }
    });

    // 5) Trả dữ liệu
    return {
        teacher_id: teacherId,
        first_name: teacher.first_name,
        last_name: teacher.last_name,
        month,
        year,

        rate_per_session: parseFloat(salary.rate_per_session),
        substitute_coefficient: parseFloat(salary.substitute_coefficient),
        makeup_coefficient: parseFloat(salary.makeup_coefficient),

        total_sessions: salary.total_sessions,
        total_makeup_sessions: salary.total_makeup_sessions,
        total_substitute_sessions: salary.total_substitute_sessions,
        total_salary: salary.total_salary,

        // dữ liệu chia theo lớp
        classes: Object.values(classes),
    };
};

const upsertSalary = async (teacherId, month, year, rate_per_session, substitute_coefficient, makeup_coefficient, totalSessions, totalMakeupSessions, totalSubstituteSessions, totalSalary) => {
    await db.execute(
        `
        INSERT INTO teacher_salaries
        (teacher_id, month, year, rate_per_session, substitute_coefficient, makeup_coefficient, total_sessions, total_makeup_sessions, total_substitute_sessions, total_salary)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
            rate_per_session = VALUES(rate_per_session),
            substitute_coefficient = VALUES(substitute_coefficient),
            makeup_coefficient = VALUES(makeup_coefficient),
            total_sessions = VALUES(total_sessions),
            total_makeup_sessions = VALUES(total_makeup_sessions),
            total_substitute_sessions = VALUES(total_substitute_sessions),
            total_salary = VALUES(total_salary),
            updated_at = CURRENT_TIMESTAMP
        `,
        [teacherId, month, year, rate_per_session, substitute_coefficient, makeup_coefficient, totalSessions, totalMakeupSessions, totalSubstituteSessions, totalSalary]
    );
};

const updateRateAndCoefficients = async (rate_per_session, substitute_coefficient, makeup_coefficient) => {
    await db.execute(
        `UPDATE teacher_salaries
         SET rate_per_session = COALESCE(?, rate_per_session),
             substitute_coefficient = COALESCE(?, substitute_coefficient),
             makeup_coefficient = COALESCE(?, makeup_coefficient)`,
        [rate_per_session, substitute_coefficient, makeup_coefficient]
    );
};

module.exports = { getAllSalaries, getByTeacher, upsertSalary, updateRateAndCoefficients, getAllSalariesForExcel };
