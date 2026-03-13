const classModel = require("../models/classModel");

// 🔹 Controller ví dụ
async function getAllClasses(req, res) {
    try {
        const { date } = req.query;
        const userId = req.user?.id;
        const role = req.user?.type; // "admin" | "teacher" | "student"

        let options = { date, role };

        if (role === "teacher") options.teacherId = userId;
        if (role === "student") options.studentId = userId;

        const classes = await classModel.getClasses(options);

        res.status(200).json({
            success: true,
            total: classes.length,
            data: classes,
        });
    } catch (error) {
        console.error("❌ Error in getAllClasses:", error);
        res.status(500).json({
            success: false,
            message: "Server error while getting classes",
        });
    }
}

module.exports = {
    getAllClasses,
};
