// services/sessionService.js
const db = require("../config/db");
const { getTodayVNStr, isSameDayYYYY } = require("../utils/dateUtilsForSession");
const { timeStrToMinutes, getCurrentMinutesVN } = require("../utils/timeUtilsForSession");
const formatDateToDisplay = require("../utils/dateUtils").formatDateToDisplay;
const { getFreeTimeSlots, CLASS_DURATION_MINUTES, toMinutes } = require("../utils/timeUtils.js");

/**
 * ✅ Tạo attendance cho buổi học bình thường và buổi học bù + câp nhật giáo viên thay thế nếu có
 * Chỉ dựa vào session đã có trong class_sessions
 */
const createAttendanceForNormalSession = async (classId, substituteTeacherId = null) => {
    if (!classId) throw new Error("Thiếu classId.");

    const todayVN = getTodayVNStr();

    // Lấy session bình thường hôm nay
    const [sessions] = await db.execute(
        `SELECT id, start_time, end_time, is_canceled, is_makeup 
         FROM class_sessions 
         WHERE class_id = ? AND DATE(session_date) = ?`,
        [classId, todayVN]
    );

    if (sessions.length === 0) {
        return { message: `Hôm nay (${formatDateToDisplay(todayVN)}) không có buổi học.` };
    }

    const session = sessions[0];

    if (session.is_canceled) {
        return { message: `Buổi học hôm nay (${formatDateToDisplay(todayVN)}) đã bị hủy.` };
    }

    // Cập nhật giáo viên thay thế nếu có
    if (substituteTeacherId) {
        await db.execute(`UPDATE class_sessions SET substitute_teacher_id = ? WHERE id = ?`, [substituteTeacherId, session.id]);
    }

    const msg = await createAttendanceIfNeeded(session.id, classId, session.start_time, session.end_time, todayVN);
    // Nếu attendance đã có và chỉ cập nhật giáo viên thay thế
    if (substituteTeacherId && msg.includes("đã tồn tại")) {
        return {
            message: `Đã cập nhật giáo viên dạy thay cho buổi học hôm nay (${formatDateToDisplay(todayVN)}).`,
            sessionId: session.id,
        };
    }

    return { message: msg, sessionId: session.id };
};

// ✅ Tạo buổi học bù hoặc OFF
const createMakeupOrOffSession = async (classId, offDate, makeupDate, substituteTeacherId = null, startTime = null, endTime = null) => {
    if (!classId || !offDate || !makeupDate) {
        throw new Error("Thiếu classId, offDate hoặc makeupDate.");
    }

    const todayVN = getTodayVNStr();

    // Lấy session OFF cũ
    const [existingSessions] = await db.execute(`SELECT * FROM class_sessions WHERE class_id = ? AND DATE(session_date) = ?`, [classId, offDate]);
    const existing = existingSessions[0];

    if (!existing) {
        throw new Error(`Không tìm thấy session ngày ${formatDateToDisplay(offDate)} để OFF.`);
    }

    // 1️⃣ Xóa attendance của buổi OFF cũ
    await db.execute(`DELETE FROM attendance WHERE session_id = ?`, [existing.id]);

    // 2️⃣ OFF buổi cũ
    await db.execute(
        `UPDATE class_sessions
     SET is_canceled = 1,
         is_makeup = 0,
         topic = ?
     WHERE id = ?`,
        [`Buổi nghỉ ngày ${formatDateToDisplay(offDate)}`, existing.id]
    );

    // 3️⃣ Tạo buổi học bù mới
    const [insertMakeup] = await db.execute(
        `INSERT INTO class_sessions 
     (class_id, session_date, start_time, end_time, topic, substitute_teacher_id, is_makeup, is_canceled)
     VALUES (?, ?, ?, ?, ?, ?, 1, 0)`,
        [classId, makeupDate, startTime, endTime, `Buổi học bù ngày ${formatDateToDisplay(makeupDate)}`, substituteTeacherId]
    );

    const newSessionId = insertMakeup.insertId;

    // 4️⃣ Nếu học bù diễn ra hôm nay → tạo attendance
    if (isSameDayYYYY(todayVN, makeupDate)) {
        const msg = await createAttendanceIfNeeded(newSessionId, classId, startTime, endTime, makeupDate);
        return {
            message: msg,
            offSessionId: existing.id,
            makeupSessionId: newSessionId,
        };
    }

    return {
        message: `Đã OFF ngày ${formatDateToDisplay(offDate)} và tạo buổi học bù ngày ${formatDateToDisplay(makeupDate)}.`,
        offSessionId: existing.id,
        makeupSessionId: newSessionId,
    };
};
/**
 * ✅ Tạo attendance nếu chưa có
 */
const createAttendanceIfNeeded = async (sessionId, classId, startTime, endTime, sessionDate) => {
    const nowMinutes = getCurrentMinutesVN();
    const startMinutes = timeStrToMinutes(startTime);
    const endMinutes = timeStrToMinutes(endTime);

    if (nowMinutes < startMinutes) return `Chưa tới giờ học (${startTime.slice(0, 5)}).`;
    if (nowMinutes > endMinutes) return `Đã quá giờ học (${endTime.slice(0, 5)}).`;

    const [existing] = await db.execute(`SELECT COUNT(*) AS count FROM attendance WHERE session_id = ?`, [sessionId]);
    if (existing[0].count > 0) return `Attendance cho buổi học (${formatDateToDisplay(sessionDate)}) đã tồn tại.`;

    await db.execute(
        `INSERT INTO attendance (session_id, student_id, status)
         SELECT ?, e.student_id, 'absent'
         FROM enrollments e
         WHERE e.class_id = ?`,
        [sessionId, classId]
    );

    return `Đã tạo danh sách điểm danh cho buổi học (${formatDateToDisplay(sessionDate)}).`;
};

/**
 * 🔹 Lấy slot trống của giáo viên trong 1 ngày
 */
const getTeacherFreeSlotsInDay = async (teacherId, session_date, classDurationMinutes = CLASS_DURATION_MINUTES) => {
    const [sessions] = await db.execute(
        `
        SELECT cs.start_time, cs.end_time
        FROM class_sessions cs
        JOIN course_classes cc ON cs.class_id = cc.id
        WHERE cs.session_date = ?
          AND (cc.teacher_id = ? OR cs.substitute_teacher_id = ?)
        ORDER BY cs.start_time
        `,
        [session_date, teacherId, teacherId]
    );

    if (!sessions || sessions.length === 0) {
        return [{ start: "07:30", end: "22:30" }];
    }

    const freeSlots = getFreeTimeSlots(sessions);

    return freeSlots.filter((slot) => {
        const startMin = toMinutes(slot.start);
        const endMin = toMinutes(slot.end);
        return endMin - startMin >= classDurationMinutes;
    });
};

// 🔹 Lấy danh sách giáo viên có thể dạy trong khung giờ
const getAvailableTeachers = async (session_date, start_time, end_time) => {
    const [rows] = await db.execute(
        `SELECT u.id, u.first_name, u.last_name
         FROM users u
         WHERE u.user_type = 'teacher'
           AND u.id NOT IN (
               SELECT cc.teacher_id
               FROM class_sessions cs
               JOIN course_classes cc ON cs.class_id = cc.id
               WHERE cs.session_date = ?
                 AND (TIME_TO_SEC(?) < TIME_TO_SEC(cs.end_time) 
                      AND TIME_TO_SEC(cs.start_time) < TIME_TO_SEC(?))
           )
         ORDER BY u.first_name, u.last_name`,
        [session_date, start_time, end_time] // tham số sẽ được escape tự động
    );

    return rows;
};

module.exports = {
    createAttendanceForNormalSession,
    createMakeupOrOffSession,
    getTeacherFreeSlotsInDay,
    getAvailableTeachers,
};
