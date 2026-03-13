const NotificationModel = require("../models/noficationModel");

// 📥 Lấy danh sách thông báo của user hiện tại
const getMyNotifications = async (req, res) => {
    try {
        const userId = req.user.id;
        const data = await NotificationModel.getNotificationsByUser(userId);
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 🔢 Lấy số thông báo chưa đọc
const getUnreadCount = async (req, res) => {
    try {
        const userId = req.user.id;
        const total = await NotificationModel.getUnreadCountByUser(userId);
        res.json({ total });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ✅ Đánh dấu 1 thông báo là đã đọc
const markRead = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const success = await NotificationModel.markNotificationAsRead(id, userId);
        if (!success) {
            return res.status(404).json({ message: "Thông báo không tồn tại" });
        }

        res.json({ message: "Đã đọc thông báo" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ✅ Đánh dấu tất cả thông báo là đã đọc
const markAllRead = async (req, res) => {
    try {
        const userId = req.user.id;
        await NotificationModel.markAllNotificationsAsRead(userId);
        res.json({ message: "Đã đọc tất cả thông báo", success: true });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getMyNotifications,
    getUnreadCount,
    markRead,
    markAllRead,
};
