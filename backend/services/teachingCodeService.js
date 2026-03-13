const crypto = require("crypto");
const ClassSessionModel = require("../models/classSessionModel");
const UserModel = require("../models/userModel");
const CourseClassModel = require("../models/courseClassModel");
const sendEmail = require("../utils/sendEmail");
const { formatDate } = require("../utils/dateUtils");

const generateTeachingCode = () => {
    // Tạo số ngẫu nhiên 3 byte → chuyển thành số từ 0 → 999999
    const randomNumber = crypto.randomInt(0, 1000000);
    return String(randomNumber).padStart(6, "0"); // đảm bảo 6 chữ số, thêm số 0 ở đầu nếu cần
};

// Lấy giờ hiện tại VN
const nowVN = () => {
    return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
};

const createAndSendCode = async (sessionId) => {
    const session = await ClassSessionModel.getTodaySessionById(sessionId);
    if (!session) throw new Error("Không có buổi học hôm nay");

    if (session.is_canceled) throw new Error("Buổi học đã bị hủy");
    if (session.confirmed) throw new Error("Buổi học đã được xác nhận trước đó");

    // 🔍 Lấy lớp học
    const courseClass = await CourseClassModel.getCourseById(session.class_id);
    if (!courseClass) throw new Error("Không tìm thấy thông tin lớp");

    // 🔍 Lấy ID giáo viên chính
    const teacherMainId = courseClass.teacher_id;

    // 🔍 Nếu có giáo viên dạy thay → ưu tiên
    const allowedTeacherId = session.substitute_teacher_id || teacherMainId;

    // 🔍 Lấy email giáo viên từ DB
    const teacher = await UserModel.getUserById(allowedTeacherId);
    if (!teacher) {
        throw new Error("Không tìm thấy giáo viên");
    }
    const teacherEmail = teacher.email;

    // 🕒 Validate giờ học
    const now = nowVN();
    const [hStart, mStart] = session.start_time.split(":").map(Number);
    const [hEnd, mEnd] = session.end_time.split(":").map(Number);

    const startTime = new Date(now);
    startTime.setHours(hStart, mStart, 0, 0);

    const endTime = new Date(now);
    endTime.setHours(hEnd, mEnd, 0, 0);

    if (now < startTime || now > endTime) {
        throw new Error("Buổi học đã kết thúc không thể tạo mã");
    }

    // 🔑 Generate + lưu
    const code = generateTeachingCode();
    const expiry = `${formatDate(session.session_date)} ${session.end_time}`;

    await ClassSessionModel.updateTeachingCode(sessionId, code, expiry);
    await sendEmail.sendTeachingCodeEmail(teacherEmail, code);

    return { code, expiry };
};

// 🔐 Xác nhận code
const confirmSessionCode = async (sessionId, code) => {
    const updated = await ClassSessionModel.confirmTeachingCode(sessionId, code);
    if (!updated) throw new Error("Mã không hợp lệ hoặc hết hạn");
    return true;
};

module.exports = {
    generateTeachingCode,
    createAndSendCode,
    confirmSessionCode,
};
