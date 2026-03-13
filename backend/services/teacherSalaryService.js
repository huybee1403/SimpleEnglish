const ClassSessionModel = require("../models/classSessionModel");
const TeacherSalaryModel = require("../models/teacherSalaryModel");
const db = require("../config/db");
const { notifyUser, notifyAdmin } = require("./noficationService");
const { hasSalaryNotification, hasAdminSalaryNotification } = require("../models/noficationModel");

// Hàm tính lương tháng cho tất cả giáo viên
const calculateMonthlySalaries = async (month, year) => {
    // Lấy tất cả giáo viên
    const [teachers] = await db.execute(`
        SELECT id, first_name, last_name 
        FROM users 
        WHERE user_type='teacher'
    `);

    for (const teacher of teachers) {
        // Lấy tất cả session trong tháng (đã fix timezone +7)
        const sessions = await ClassSessionModel.getSessionsForTeacherInMonth(teacher.id, month, year);

        // Khởi tạo biến
        let totalSessions = 0;
        let totalMakeupSessions = 0;
        let totalSubstituteSessions = 0;
        let totalSalary = 0;

        // Lấy thông tin lương/hệ số từ bảng teacher_salaries nếu đã có record
        const [salaryRows] = await db.execute(
            `
            SELECT rate_per_session, substitute_coefficient, makeup_coefficient 
            FROM teacher_salaries 
            WHERE teacher_id=? AND month=? AND year=?
            `,
            [teacher.id, month, year]
        );

        // Nếu chưa có thì dùng mặc định
        let rate = 200000;
        let substitute_coef = 1.2;
        let makeup_coef = 1.2;

        if (salaryRows.length > 0) {
            rate = parseFloat(salaryRows[0].rate_per_session);
            substitute_coef = parseFloat(salaryRows[0].substitute_coefficient);
            makeup_coef = parseFloat(salaryRows[0].makeup_coefficient);
        } else {
            await TeacherSalaryModel.upsertSalary(teacher.id, month, year, rate, substitute_coef, makeup_coef, 0, 0, 0, 0);
        }

        sessions.forEach((s) => {
            const isMakeup = s.is_makeup === 1 || s.is_makeup === true;
            const isSubstitute = s.substitute_teacher_id === teacher.id;
            const isMainTeacher = s.main_teacher_id === teacher.id;

            // TH1 – Buổi thường + giáo viên chính dạy
            if (!isMakeup && isMainTeacher) {
                totalSessions += 1;
                totalSalary += rate;
                return;
            }

            // TH2 – Buổi thường + giáo viên dạy thay
            if (!isMakeup && isSubstitute) {
                totalSubstituteSessions += 1;
                totalSalary += rate * substitute_coef;
                return;
            }

            // TH3 – Buổi bù + giáo viên dạy thay
            if (isMakeup && isSubstitute) {
                totalSubstituteSessions += 1;
                totalMakeupSessions += 1;
                totalSalary += rate * makeup_coef;
                return;
            }

            // TH4 – Buổi bù + giáo viên chính dạy
            if (isMakeup && isMainTeacher) {
                totalMakeupSessions += 0;
                totalSalary += rate;
                return;
            }
        });

        // Cập nhật vào teacher_salaries
        await TeacherSalaryModel.upsertSalary(teacher.id, month, year, rate, substitute_coef, makeup_coef, totalSessions, totalMakeupSessions, totalSubstituteSessions, totalSalary);

        // 🔔 THÔNG BÁO CHO GIÁO VIÊN (SAU KHI TÍNH XONG) CHỈ GỬI NẾU CHƯA CÓ
        const existed = await hasSalaryNotification(teacher.id, month, year);

        if (!existed) {
            await notifyUser({
                user_id: teacher.id,
                type: "salary_released",
                title: "💰 Lương Tháng Đã Được Tính",
                message: `Lương tháng ${month}/${year} của bạn đã được cập nhật.`,
            });
        }
    }
    // 🔔 ADMIN → chỉ 1 lần
    const adminNotified = await hasAdminSalaryNotification(month, year);

    if (!adminNotified) {
        await notifyAdmin({
            type: "salary_released",
            title: "📊 Hoàn Tất Tính Lương",
            message: `Hệ thống đã tính xong lương giáo viên tháng ${month}/${year}.`,
        });
    }
};

module.exports = { calculateMonthlySalaries };
