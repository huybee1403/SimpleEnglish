const mysql = require("mysql2/promise");
require("dotenv").config();

const { notifyUser, notifyAdmin } = require("./noficationService");
const { hasTodayClassNotification, hasAdminTodayClassNotification } = require("../models/noficationModel");

const notifyTodayClassesOnStartup = async () => {
    console.log("🔔 Kiểm tra buổi học hôm nay...");

    let db;

    try {
        db = await mysql.createConnection({
            host: process.env.DB_HOST || "localhost",
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASS || "",
        });

        const databaseName = process.env.DB_NAME || "test";

        // ❗ Kiểm tra DB tồn tại
        const [dbExists] = await db.query(`SHOW DATABASES LIKE ?`, [databaseName]);
        if (dbExists.length === 0) {
            console.log(`⚠️ Database '${databaseName}' chưa tồn tại — bỏ qua thông báo.`);
            return;
        }

        await db.changeUser({ database: databaseName });

        const today = new Date().toLocaleDateString("sv-SE", {
            timeZone: "Asia/Ho_Chi_Minh",
        });

        // 🔹 Lấy tất cả buổi học hôm nay
        const [sessions] = await db.execute(
            `
            SELECT 
                cs.id AS session_id,
                cs.class_id,
                cc.name AS class_name,
                cc.teacher_id
            FROM class_sessions cs
            JOIN course_classes cc ON cs.class_id = cc.id
            WHERE cs.session_date = ?
        `,
            [today]
        );

        let totalSessions = sessions.length;

        for (const s of sessions) {
            /* 👨‍🏫 GIÁO VIÊN */
            const teacherNotified = await hasTodayClassNotification(s.teacher_id, s.session_id, today);

            if (!teacherNotified) {
                await notifyUser({
                    user_id: s.teacher_id,
                    type: "today_class",
                    title: "📚 Hôm Nay Có Buổi Dạy",
                    message: `Hôm nay bạn có buổi dạy lớp "${s.class_name}".`,
                    related_id: s.session_id,
                    notify_date: today,
                });
            }

            /* 🎓 HỌC SINH */
            const [students] = await db.execute(`SELECT student_id FROM enrollments WHERE class_id = ?`, [s.class_id]);

            for (const st of students) {
                const studentNotified = await hasTodayClassNotification(st.student_id, s.session_id, today);

                if (!studentNotified) {
                    await notifyUser({
                        user_id: st.student_id,
                        type: "today_class",
                        title: "📘 Hôm Nay Có Buổi Học",
                        message: `Hôm nay bạn có buổi học lớp "${s.class_name}".`,
                        related_id: s.session_id,
                        notify_date: today,
                    });
                }
            }
        }

        /* 👨‍💼 ADMIN */
        if (totalSessions > 0) {
            const adminNotified = await hasAdminTodayClassNotification(today);

            if (!adminNotified) {
                await notifyAdmin({
                    type: "today_class",
                    title: "📊 Lịch Học Hôm Nay",
                    message: `Hôm nay có ${totalSessions} buổi học diễn ra.`,
                    notify_date: today,
                });
            }
        }

        console.log("✅ Hoàn tất thông báo buổi học hôm nay");
    } catch (err) {
        console.error("❌ Lỗi notifyTodayClassesOnStartup:", err.message);
    } finally {
        if (db) await db.end();
    }
};

// 👉 chạy 1 lần khi server start
notifyTodayClassesOnStartup();

module.exports = notifyTodayClassesOnStartup;
