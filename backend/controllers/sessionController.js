// controllers/sessionController.js
const { createAttendanceForNormalSession, createMakeupOrOffSession, getTeacherFreeSlotsInDay, getAvailableTeachers } = require("../services/sessionService");

/**
 * POST /api/sessions/normal
 * Tạo attendance cho buổi học bình thường hôm nay
 * body: { classId, substituteTeacherId (optional) }
 */
const createNormalSession = async (req, res) => {
    try {
        const { classId, substituteTeacherId } = req.body;
        const result = await createAttendanceForNormalSession(classId, substituteTeacherId);
        return res.status(200).json(result);
    } catch (err) {
        console.error("Error in createNormalSession:", err);
        return res.status(500).json({ message: "❌ Lỗi server khi tạo buổi học bình thường.", error: err.message });
    }
};

/**
 * POST /api/sessions/makeup-off
 * Tạo session + attendance cho buổi học bù hoặc nghỉ
 * body: { classId, substituteTeacherId (optional), makeupDate (optional), offDate (optional) }
 */
const createMakeupOrOff = async (req, res) => {
    try {
        const { classId, substituteTeacherId, makeupDate, offDate, start_time, end_time } = req.body;
        console.log("value :", { classId, substituteTeacherId, makeupDate, offDate, start_time, end_time });

        if (!classId) {
            return res.status(400).json({
                message: "Thiếu classId.",
            });
        }
        // Gọi service với tham số đầy đủ
        const result = await createMakeupOrOffSession(classId, offDate || null, makeupDate || null, substituteTeacherId, start_time || null, end_time || null);
        return res.status(200).json(result);
    } catch (err) {
        return res.status(500).json({
            message: "❌ Lỗi server khi tạo buổi học bù hoặc OFF.",
            error: err.message,
        });
    }
};

/**
 * GET /api/teachers/:teacherId/free-slots?date=YYYY-MM-DD
 * Trả về danh sách slot trống của giáo viên trong ngày
 */
const getFreeSlots = async (req, res) => {
    try {
        const teacherId = parseInt(req.params.teacherId);
        const session_date = req.query.date;

        if (!teacherId || !session_date) {
            return res.status(400).json({ message: "Thiếu teacherId hoặc date" });
        }

        const slots = await getTeacherFreeSlotsInDay(teacherId, session_date);

        return res.json({
            teacherId,
            date: session_date,
            freeSlots: slots,
        });
    } catch (error) {
        console.error("Error in getFreeSlots:", error);
        return res.status(500).json({ message: "Lỗi server khi lấy slot trống" });
    }
};

/**
 * Lấy danh sách giáo viên rảnh trong khung giờ nhất định
 * GET /api/teachers/available?date=YYYY-MM-DD&start_time=HH:mm&end_time=HH:mm
 */
const getAvailableTeachersController = async (req, res) => {
    try {
        const { date: session_date, start_time, end_time } = req.query;

        if (!session_date || !start_time || !end_time) {
            return res.status(400).json({ message: "Thiếu date, start_time hoặc end_time" });
        }

        // 🔹 Gọi service
        const availableTeachers = await getAvailableTeachers(session_date, start_time, end_time);

        return res.json({
            date: session_date,
            start_time,
            end_time,
            availableTeachers,
        });
    } catch (error) {
        console.error("Error in getAvailableTeachersController:", error);
        return res.status(500).json({ message: "Lỗi server khi lấy danh sách giáo viên rảnh" });
    }
};

module.exports = {
    createNormalSession,
    createMakeupOrOff,
    getFreeSlots,
    getAvailableTeachersController,
};
