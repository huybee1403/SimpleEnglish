const db = require("../config/db");

// Tạo notification
const createNotification = async ({ user_id, type, title, message, related_id }) => {
    const [result] = await db.execute(
        `INSERT INTO notifications (user_id, type, title, message, related_id)
         VALUES (?, ?, ?, ?, ?)`,
        [user_id, type, title, message, related_id]
    );
    return result.insertId;
};

// Lấy danh sách notification theo user
const getNotificationsByUser = async (userId) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM notifications
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );
    return rows;
};

// Đếm số notification chưa đọc
const getUnreadCountByUser = async (userId) => {
    const [[row]] = await db.execute(
        `SELECT COUNT(*) AS total
         FROM notifications
         WHERE user_id = ? AND is_read = FALSE`,
        [userId]
    );
    return row.total;
};

// Đánh dấu 1 notification đã đọc
const markNotificationAsRead = async (id, userId) => {
    const [result] = await db.execute(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE id = ? AND user_id = ?`,
        [id, userId]
    );
    return result.affectedRows > 0;
};

// Đánh dấu tất cả notification đã đọc
const markAllNotificationsAsRead = async (userId) => {
    await db.execute(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE user_id = ?`,
        [userId]
    );
};

// Kiểm tra thông báo lương đã tồn tại chưa
const hasSalaryNotification = async (user_id, month, year) => {
    const [rows] = await db.execute(
        `
        SELECT id 
        FROM notifications
        WHERE user_id = ?
          AND type = 'salary_released'
          AND message LIKE ?
        LIMIT 1
        `,
        [user_id, `%${month}/${year}%`]
    );

    return rows.length > 0;
};

// ✅ Check admin đã có thông báo tính lương tháng này chưa
const hasAdminSalaryNotification = async (month, year) => {
    const [rows] = await db.execute(
        `
        SELECT n.id
        FROM notifications n
        JOIN users u ON n.user_id = u.id
        WHERE u.user_type = 'admin'
          AND n.type = 'salary_released'
          AND n.message LIKE ?
        LIMIT 1
        `,
        [`%${month}/${year}%`]
    );

    return rows.length > 0;
};

// 🔹 Check giáo viên / học sinh đã nhận thông báo buổi học hôm nay chưa
const hasTodayClassNotification = async (userId, sessionId, date) => {
    const [rows] = await db.execute(
        `
        SELECT id FROM notifications
        WHERE user_id = ?
          AND type = 'today_class'
          AND related_id = ?
          AND DATE(created_at) = ?
        LIMIT 1
    `,
        [userId, sessionId, date]
    );

    return rows.length > 0;
};

// 🔹 Check admin (chỉ 1 thông báo/ngày)
const hasAdminTodayClassNotification = async (date) => {
    const [rows] = await db.execute(
        `
        SELECT n.id
        FROM notifications n
        JOIN users u ON n.user_id = u.id
        WHERE u.user_type = 'admin'
          AND n.type = 'today_class'
          AND DATE(n.created_at) = ?
        LIMIT 1
    `,
        [date]
    );

    return rows.length > 0;
};

module.exports = {
    createNotification,
    getNotificationsByUser,
    getUnreadCountByUser,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    hasSalaryNotification,
    hasAdminSalaryNotification,
    hasTodayClassNotification,
    hasAdminTodayClassNotification,
};
