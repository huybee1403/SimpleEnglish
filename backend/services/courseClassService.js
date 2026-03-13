const db = require("../config/db.js");
const { generatePlannedSessions, checkTeacherConflict, findMakeupSlot } = require("../utils/scheduleHelper.js");

exports.createCourseClassService = async (classInfo) => {
    try {
        // 🧩 1️⃣ Tạo lớp học
        const [result] = await db.execute(
            `INSERT INTO course_classes 
            (name, description, duration, teacher_id, start_date, end_date, days_of_week, number_of_sessions_per_week, start_time, end_time)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                classInfo.name,
                classInfo.description || null,
                classInfo.duration,
                classInfo.teacher_id,
                classInfo.start_date,
                classInfo.end_date || null,
                classInfo.days_of_week,
                classInfo.number_of_sessions_per_week,
                classInfo.start_time,
                classInfo.end_time,
            ]
        );

        const classId = result.insertId;
        const teacherId = classInfo.teacher_id;

        // 🧩 2️⃣ Sinh danh sách ngày học dự kiến
        const plannedDates = generatePlannedSessions(classInfo.start_date, classInfo.duration, classInfo.days_of_week);

        const createdSessions = [];
        let topicCounter = 1;

        // 🧩 3️⃣ Tạo buổi học và xử lý trùng giờ
        for (const session_date of plannedDates) {
            let insertDate = session_date; // ✅ dùng biến mới thay vì gán lại session_date
            let sessionStart = classInfo.start_time;
            let sessionEnd = classInfo.end_time;
            let isMakeup = false;

            const conflict = await checkTeacherConflict(teacherId, insertDate, sessionStart, sessionEnd);

            if (conflict) {
                // 🔹 Tìm slot bù
                const makeupSlot = await findMakeupSlot(teacherId, insertDate, sessionStart, sessionEnd, classInfo.end_date);

                if (!makeupSlot) {
                    console.warn(`⚠️ Không thể sắp xếp buổi học bù cho ngày ${insertDate}`);
                    continue; // bỏ qua buổi này
                }

                insertDate = makeupSlot.date;
                sessionStart = makeupSlot.start_time;
                sessionEnd = makeupSlot.end_time;
                isMakeup = false;
            }

            // 🔹 Chèn vào class_sessions
            await db.execute(
                `INSERT INTO class_sessions 
                 (class_id, session_date, start_time, end_time, is_makeup, topic)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [classId, insertDate, sessionStart, sessionEnd, isMakeup, `Buổi ${topicCounter}`]
            );

            createdSessions.push(insertDate);
            topicCounter++;
        }

        // 🧩 4️⃣ Cập nhật end_date = ngày cuối cùng có buổi học
        if (createdSessions.length > 0) {
            const endDate = createdSessions[createdSessions.length - 1];
            await db.execute(`UPDATE course_classes SET end_date = ? WHERE id = ?`, [endDate, classId]);
        }

        // 🧩 5️⃣ Cập nhật start_time & end_time phổ biến nhất
        const [timeStats] = await db.execute(
            `SELECT start_time, end_time, COUNT(*) AS count
             FROM class_sessions
             WHERE class_id = ?
             GROUP BY start_time, end_time
             ORDER BY count DESC
             LIMIT 1`,
            [classId]
        );

        if (timeStats.length > 0) {
            const { start_time, end_time } = timeStats[0];
            await db.execute(`UPDATE course_classes SET start_time = ?, end_time = ? WHERE id = ?`, [start_time, end_time, classId]);
        }

        return {
            message: "Tạo lớp học thành công",
            class_id: classId,
            total_sessions: createdSessions.length,
            end_date: createdSessions[createdSessions.length - 1] || null,
        };
    } catch (error) {
        console.error("❌ Lỗi khi tạo lớp học:", error);
        throw error;
    }
};
