// utils/timeUtils.js
// Xử lý thời gian (giờ, phút) trong ngày

const CLASS_DURATION_MINUTES = 180; // 3 tiếng
const MAX_END_TIME_MINUTES = 22 * 60 + 30; // 22:30
const MIN_START_TIME_MINUTES = 7 * 60; // 07:00

// ----------------------
// ⚙️ Chuyển đổi & xử lý cơ bản
// ----------------------
function toMinutes(time) {
    if (!time) return 0;
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
}

function minutesToHHMM(minutes) {
    const hh = Math.floor(minutes / 60);
    const mm = minutes % 60;
    return `${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}`;
}

function addMinutesToTime(time, minutesToAdd) {
    const total = toMinutes(time) + minutesToAdd;
    return minutesToHHMM(total);
}

// ----------------------
// ✅ Kiểm tra slot có thể xếp không (start -> nextStart)
// ----------------------
function isSlotAvailable(start, nextStart) {
    const startMin = toMinutes(start);
    const nextMin = toMinutes(nextStart);
    const endMin = startMin + CLASS_DURATION_MINUTES;

    // Slot hợp lệ nếu không vượt quá giới hạn và không trùng lớp kế
    return endMin <= nextMin && endMin <= MAX_END_TIME_MINUTES;
}

// ----------------------
// ✅ Tìm các khoảng trống trong ngày dựa vào lịch của GV
// ----------------------
function getFreeTimeSlots(teacherSessions) {
    if (!Array.isArray(teacherSessions)) return [];

    // Sort theo thời gian bắt đầu
    const sorted = teacherSessions
        .map((s) => ({
            start: toMinutes(s.start_time),
            end: toMinutes(s.end_time),
        }))
        .sort((a, b) => a.start - b.start);

    const freeSlots = [];
    let current = MIN_START_TIME_MINUTES;

    for (const { start, end } of sorted) {
        // Nếu có khoảng trống đủ 3 tiếng giữa current và lớp kế tiếp
        if (start - current >= CLASS_DURATION_MINUTES) {
            freeSlots.push({
                start: minutesToHHMM(current),
                end: minutesToHHMM(start),
            });
        }
        // Cập nhật current để nhảy qua lớp hiện tại
        current = Math.max(current, end);
    }

    // Sau khi duyệt hết, kiểm tra phần cuối ngày
    if (MAX_END_TIME_MINUTES - current >= CLASS_DURATION_MINUTES) {
        freeSlots.push({
            start: minutesToHHMM(current),
            end: minutesToHHMM(MAX_END_TIME_MINUTES),
        });
    }

    return freeSlots;
}

// ----------------------
// ✅ Hàm kiểm tra có bị trùng lớp không (sử dụng cho validate)
// ----------------------
function isOverlapping(startA, endA, startB, endB) {
    const aStart = toMinutes(startA);
    const aEnd = toMinutes(endA);
    const bStart = toMinutes(startB);
    const bEnd = toMinutes(endB);
    return aStart < bEnd && bStart < aEnd;
}

module.exports = {
    toMinutes,
    minutesToHHMM,
    addMinutesToTime,
    isSlotAvailable,
    getFreeTimeSlots,
    isOverlapping,
    CLASS_DURATION_MINUTES,
    MAX_END_TIME_MINUTES,
    MIN_START_TIME_MINUTES,
};
