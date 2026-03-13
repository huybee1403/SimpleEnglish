const db = require("../config/db.js");
const { parseVNDate, addDays, formatDate, toWeekday } = require("./dateUtils.js");
const { toMinutes, addMinutesToTime, isOverlapping, getFreeTimeSlots, CLASS_DURATION_MINUTES, MAX_END_TIME_MINUTES } = require("./timeUtils.js");

// 🔹 Sinh danh sách buổi học dự kiến
function generatePlannedSessions(start_date, duration, days_of_week) {
    const validDays = days_of_week.split(",").map((x) => parseInt(x.trim()));
    const sessions = [];
    let current = parseVNDate(start_date);

    // tìm ngày đầu tiên hợp lệ
    while (!validDays.includes(toWeekday(current))) {
        current = addDays(current, 1);
    }

    const totalDays = duration * 7;
    let addedDays = 0;

    while (addedDays < totalDays) {
        if (validDays.includes(toWeekday(current))) {
            sessions.push(formatDate(current));
        }
        current = addDays(current, 1);
        addedDays++;
    }

    return sessions;
}

// 🔹 Kiểm tra trùng lịch của giáo viên
async function checkTeacherConflict(teacherId, session_date, start_time, end_time) {
    const [rows] = await db.execute(
        `SELECT cs.start_time, cs.end_time
         FROM class_sessions cs
         JOIN course_classes cc ON cs.class_id = cc.id
         WHERE cc.teacher_id = ? AND cs.session_date = ?`,
        [teacherId, session_date]
    );

    return rows.some((s) => isOverlapping(s.start_time, s.end_time, start_time, end_time));
}

// 🔹 Tìm slot bù hợp lệ cho giáo viên
async function findMakeupSlot(teacherId, fromDate, start_time, end_time, endDate) {
    if (!teacherId || !fromDate) return null;

    if (!endDate) {
        const fallback = addDays(parseVNDate(fromDate), 28);
        endDate = formatDate(fallback);
    }

    const startMinutes = toMinutes(start_time || "07:30");
    const defaultStart = start_time || "07:30";
    const defaultEnd = addMinutesToTime(defaultStart, CLASS_DURATION_MINUTES);

    let current = parseVNDate(fromDate);
    const searchEnd = parseVNDate(endDate);

    while (current <= searchEnd) {
        const candidateDate = formatDate(current);

        // Lấy lịch dạy của giáo viên trong ngày
        const [sessions] = await db.execute(
            `SELECT cs.start_time, cs.end_time
             FROM class_sessions cs
             JOIN course_classes cc ON cs.class_id = cc.id
             WHERE cc.teacher_id = ? AND cs.session_date = ?
             ORDER BY cs.start_time`,
            [teacherId, candidateDate]
        );

        if (sessions.length === 0) {
            // Giáo viên rảnh cả ngày
            if (toMinutes(defaultEnd) <= MAX_END_TIME_MINUTES) {
                return { date: candidateDate, start_time: defaultStart, end_time: defaultEnd };
            }
        } else {
            // Có lịch → tìm slot trống
            const freeSlots = getFreeTimeSlots(sessions);

            for (const slot of freeSlots) {
                const slotStart = slot.start;
                const slotEnd = addMinutesToTime(slot.start, CLASS_DURATION_MINUTES);

                const conflict = sessions.some((s) => isOverlapping(slotStart, slotEnd, s.start_time, s.end_time));

                if (!conflict && toMinutes(slotEnd) <= MAX_END_TIME_MINUTES) {
                    return {
                        date: candidateDate,
                        start_time: slotStart,
                        end_time: slotEnd,
                        offset: Math.abs(toMinutes(slotStart) - startMinutes),
                    };
                }
            }
        }

        current = addDays(current, 1);
    }

    return null;
}

module.exports = {
    generatePlannedSessions,
    checkTeacherConflict,
    findMakeupSlot,
};
