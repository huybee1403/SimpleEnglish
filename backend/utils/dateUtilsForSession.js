/**
 * Lấy ngày hôm nay ở múi giờ VN (YYYY-MM-DD)
 */
const getTodayVNStr = () => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const vnTime = new Date(utc + 7 * 3600000); // UTC+7
    const yyyy = vnTime.getFullYear();
    const mm = String(vnTime.getMonth() + 1).padStart(2, "0");
    const dd = String(vnTime.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
};

/**
 * Lấy thứ trong tuần của ngày YYYY-MM-DD (2–8, Thứ 2–Chủ nhật)
 */
const getWeekdayVNFromDateStr = (dateStr) => {
    const jsDay = new Date(dateStr).getDay(); // Chủ nhật = 0
    return jsDay === 0 ? 8 : jsDay + 1;
};

/**
 * So sánh 2 ngày YYYY-MM-DD
 */
const isSameDayYYYY = (dateStr1, dateStr2) => dateStr1 === dateStr2;

/**
 * Đếm số buổi học từ startDate đến targetDate theo validDays
 * validDays: mảng [2,3,4...] tương ứng Thứ 2 – Chủ nhật
 */
const countSessionNumber = (startDate, targetDate, validDays) => {
    const start = new Date(startDate);
    const end = new Date(targetDate);
    let count = 0;
    while (start <= end) {
        const weekday = start.getDay() === 0 ? 8 : start.getDay() + 1;
        if (validDays.includes(weekday)) count++;
        start.setDate(start.getDate() + 1);
    }
    return count;
};

module.exports = { getTodayVNStr, getWeekdayVNFromDateStr, isSameDayYYYY, countSessionNumber };
