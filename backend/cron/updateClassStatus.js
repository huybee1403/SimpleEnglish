const mysql = require("mysql2/promise"); // dùng promise client
require("dotenv").config();

async function updateClassStatusOnStartup() {
    console.log("🔄 Kiểm tra và cập nhật trạng thái lớp học...");

    let db;

    try {
        // 🔹 Tạo kết nối (có thể chưa có database)
        db = await mysql.createConnection({
            host: process.env.DB_HOST || "localhost",
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASS || "",
            multipleStatements: true,
        });

        const databaseName = process.env.DB_NAME || "test";

        // 🔹 Kiểm tra DB có tồn tại không
        const [dbExists] = await db.query(`SHOW DATABASES LIKE ?`, [databaseName]);
        if (dbExists.length === 0) {
            console.log(`⚠️ Database '${databaseName}' chưa được tạo — bỏ qua kiểm tra trạng thái lớp.`);
            return;
        }

        // 🔹 Chuyển sang DB đó
        await db.changeUser({ database: databaseName });

        // 🔹 Kiểm tra bảng course_classes có tồn tại không
        const [tableExists] = await db.query(`SHOW TABLES LIKE 'course_classes'`);
        if (tableExists.length === 0) {
            console.log(`⚠️ Bảng 'course_classes' chưa được tạo — bỏ qua cập nhật trạng thái.`);
            return;
        }

        // ✅ 1. Cập nhật lớp đã kết thúc
        const [completedResult] = await db.execute(`
            UPDATE course_classes
            SET status = 'completed'
            WHERE end_date < CURDATE() AND status != 'completed'
        `);

        // ✅ 2. Cập nhật lớp đang diễn ra
        const [ongoingResult] = await db.execute(`
            UPDATE course_classes
            SET status = 'ongoing'
            WHERE start_date <= CURDATE()
              AND end_date >= CURDATE()
              AND status != 'ongoing'
        `);

        const totalUpdated = (completedResult.affectedRows || 0) + (ongoingResult.affectedRows || 0);

        if (totalUpdated > 0) {
            console.log(`✅ Đã cập nhật ${completedResult.affectedRows} lớp thành 'completed' và ${ongoingResult.affectedRows} lớp thành 'ongoing'.`);
        } else {
            console.log("📘 Không có lớp nào cần cập nhật trạng thái.");
        }
    } catch (err) {
        console.error("❌ Lỗi khi cập nhật trạng thái lớp:", err.message);
    } finally {
        if (db) await db.end(); // 🔹 đóng kết nối khi xong
    }
}

// Gọi ngay khi file được import
updateClassStatusOnStartup();

module.exports = updateClassStatusOnStartup;
