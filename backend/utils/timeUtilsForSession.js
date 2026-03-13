/**
 * Chuyển "HH:MM:SS" sang phút
 */
const timeStrToMinutes = (timeStr) => {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
};

/**
 * Lấy thời gian hiện tại ở phút (UTC+7)
 */
const getCurrentMinutesVN = () => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const vnTime = new Date(utc + 7 * 3600000);
    return vnTime.getHours() * 60 + vnTime.getMinutes();
};

module.exports = { timeStrToMinutes, getCurrentMinutesVN };
