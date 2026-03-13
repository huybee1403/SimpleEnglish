const db = require("../config/db");
const { createNotification } = require("../models/noficationModel");

// 🔔 Thông báo cho tất cả ADMIN
const notifyAdmin = async ({ title, message, type, related_id = null }) => {
    const [admins] = await db.execute(`SELECT id FROM users WHERE user_type = 'admin'`);

    for (const admin of admins) {
        await createNotification({
            user_id: admin.id,
            type,
            title,
            message,
            related_id,
        });
    }
};

// 🔔 Thông báo cho 1 user
const notifyUser = async ({ user_id, type, title, message, related_id = null }) => {
    return createNotification({
        user_id,
        type,
        title,
        message,
        related_id,
    });
};

module.exports = {
    notifyAdmin,
    notifyUser,
};
