// utils/dateUtils.js
// Xử lý ngày giờ theo múi giờ Việt Nam (UTC+7)

const VN_OFFSET = 7 * 60; // phút

function parseVNDate(dateStr) {
    if (!dateStr) {
        console.warn("⚠️ parseVNDate nhận undefined hoặc null");
        return null;
    }
    const [year, month, day] = dateStr.split("-").map(Number);
    // Tạo Date theo UTC, sau đó cộng thêm offset của Việt Nam
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    return new Date(utcDate.getTime() + VN_OFFSET * 60 * 1000);
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function formatDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
}

function getDayOfWeek(date) {
    return date.getDay();
}

function toWeekday(date) {
    const day = getDayOfWeek(date);
    return day === 0 ? 8 : day + 1;
}

function countSessionsBetween(startDate, endDate, validDays) {
    let start = parseVNDate(startDate);
    const end = parseVNDate(endDate);
    let count = 0;
    while (start <= end) {
        if (validDays.includes(toWeekday(start))) count++;
        start = addDays(start, 1);
    }
    return count;
}

function getTodayStr() {
    const now = new Date();
    const utcNow = now.getTime() + now.getTimezoneOffset() * 60000; // về UTC
    const vnNow = new Date(utcNow + VN_OFFSET * 60 * 1000); // rồi cộng 7 tiếng
    return formatDate(vnNow);
}

function formatDateToDisplay(dateStr) {
    if (!dateStr) return "";
    const [yyyy, mm, dd] = dateStr.split("-");
    return `${dd}-${mm}-${yyyy}`;
}

module.exports = {
    parseVNDate,
    addDays,
    formatDate,
    getDayOfWeek,
    toWeekday,
    countSessionsBetween,
    getTodayStr,
    formatDateToDisplay,
};
