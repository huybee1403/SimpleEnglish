import getVietnameseDays from "./getVietnameseDays";

// 🔹 Định dạng yyyy-mm-dd → dd-mm-yyyy
export const formatDateToDisplay = (dateStr) => {
    if (!dateStr) return "";
    const [yyyy, mm, dd] = dateStr.split("-");
    return `${dd}-${mm}-${yyyy}`;
};

// 🔹 Lấy ngày hôm nay ở định dạng yyyy-mm-dd (chuẩn cho input[type="date"])
export const getTodayInputFormat = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
};

// 🔹 Lấy tên thứ bằng tiếng Việt (dựa trên utils gốc)
export const getVietnameseDayOfWeek = (dateStr) => {
    const date = new Date(dateStr);
    const jsDay = date.getDay(); // 0 = Chủ Nhật
    const customDay = jsDay === 0 ? 8 : jsDay + 1;
    return getVietnameseDays(String(customDay));
};

// 🔹 LocalStorage helpers
const STORAGE_KEY = "selectedDate";

export const loadSavedDate = () => {
    return localStorage.getItem(STORAGE_KEY) || null;
};

export const saveSelectedDate = (dateStr) => {
    localStorage.setItem(STORAGE_KEY, dateStr);
};
