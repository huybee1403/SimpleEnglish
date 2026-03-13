// context/NotificationContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { getAllNotifications, markAllNotificationsRead } from "../../utils//api";

// 🔹 Tạo context
const NotificationContext = createContext();

// 🔹 Provider
export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);

    // 🔹 Hàm fetch notifications
    const getNotifications = async () => {
        try {
            setLoading(true);
            const response = await getAllNotifications();
            setNotifications(response);
            setLoading(false);
        } catch (error) {
            console.error("❌ Lỗi khi lấy notifications:", error);
            setLoading(false);
        }
    };
    // 🔹 Hàm đánh dấu tất cả đã đọc
    const markAllRead = async () => {
        try {
            const response = await markAllNotificationsRead(); // gọi API backend
        } catch (error) {
            console.error("❌ Lỗi khi đánh dấu tất cả notifications đã đọc:", error);
        }
    };

    // 🔹 Gọi khi mount
    useEffect(() => {
        getNotifications();
    }, []);

    // 🔹 Context value
    return (
        <NotificationContext.Provider
            value={{
                notifications,
                loading,
                refreshNotifications: getNotifications,
                markAllRead,
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
};

// 🔹 Hook sử dụng context
export const useNotifications = () => {
    return useContext(NotificationContext);
};
