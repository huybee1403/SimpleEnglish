module.exports = (req, res, next) => {
    const { days_of_week, number_of_sessions_per_week } = req.body;

    if (!days_of_week || !number_of_sessions_per_week) {
        return res.status(400).json({ message: "Phải cung cấp days_of_week và number_of_sessions_per_week." });
    }

    const daysArray = days_of_week.split(",").map((day) => parseInt(day.trim()));

    // Kiểm tra trùng lặp hoặc giá trị không hợp lệ (ngày trong tuần chỉ từ 1 đến 7)
    const isValidDays = daysArray.every((day) => day >= 2 && day <= 8);
    const uniqueDays = new Set(daysArray);

    if (!isValidDays) {
        return res.status(400).json({ message: "days_of_week chỉ được chứa các số từ 2 (Thứ 2) đến 8 (Chủ nhật)." });
    }

    if (uniqueDays.size != number_of_sessions_per_week) {
        return res.status(400).json({
            message: `Số ngày trong tuần (${uniqueDays.size}) phải khớp với số buổi học mỗi tuần (${number_of_sessions_per_week}).`,
        });
    }

    next();
};
