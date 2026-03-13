const TeacherSalaryService = require("../services/teacherSalaryService");
const TeachingCodeService = require("../services/teachingCodeService");
const TeacherSalaryModel = require("../models/teacherSalaryModel");
const { exportTeacherSalariesToExcel } = require("../utils/excelHelper");

const getSalaries = async (req, res) => {
    try {
        const month = parseInt(req.query.month);
        const year = parseInt(req.query.year);
        if (!month || !year) return res.status(400).json({ message: "Thiếu month hoặc year" });

        await TeacherSalaryService.calculateMonthlySalaries(month, year);
        const salaries = await TeacherSalaryModel.getAllSalaries(month, year);
        res.json(salaries);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi khi lấy lương giáo viên" });
    }
};

const exportSalaries = async (req, res) => {
    try {
        const month = parseInt(req.query.month);
        const year = parseInt(req.query.year);
        if (!month || !year) return res.status(400).json({ message: "Thiếu month hoặc year" });

        await TeacherSalaryService.calculateMonthlySalaries(month, year);
        const salaries = await TeacherSalaryModel.getAllSalariesForExcel(month, year);

        await exportTeacherSalariesToExcel(salaries, month, year, res);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi khi xuất Excel" });
    }
};

const getSalaryByTeacher = async (req, res) => {
    try {
        const teacherId = Number(req.params.teacherId);
        const { month, year } = req.query;

        if (!teacherId || !month || !year) {
            return res.status(400).json({
                message: "Thiếu teacherId, month hoặc year.",
            });
        }

        const result = await TeacherSalaryModel.getByTeacher(teacherId, month, year);

        if (!result) {
            return res.status(404).json({
                message: "Không tìm thấy lương cho giáo viên trong tháng này.",
            });
        }

        return res.status(200).json({
            message: "Lấy dữ liệu lương thành công.",
            data: result,
        });
    } catch (err) {
        console.error("Lỗi getByTeacher:", err);
        return res.status(500).json({ message: "Lỗi server.", error: err.message });
    }
};

const sendTeachingCode = async (req, res) => {
    try {
        const sessionId = req.params.id;
        const { code, expiry } = await TeachingCodeService.createAndSendCode(sessionId);
        return res.json({
            message: "Tạo mã thành công!",
            code,
            expiry,
        });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ message: err.message });
    }
};

const confirmTeachingCode = async (req, res) => {
    try {
        const sessionId = req.params.id;
        const { code } = req.body;

        const confirmed = await TeachingCodeService.confirmSessionCode(sessionId, code);
        if (confirmed) res.json({ message: "Xác nhận thành công" });
        else res.status(400).json({ message: "Code sai hoặc đã hết hạn" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi xác nhận code" });
    }
};

const updateSalaryConfig = async (req, res) => {
    try {
        const { rate_per_session = null, substitute_coefficient = null, makeup_coefficient = null } = req.body;

        await TeacherSalaryModel.updateRateAndCoefficients(rate_per_session, substitute_coefficient, makeup_coefficient);

        res.json({
            message: "Cập nhật cấu hình lương thành công",
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

module.exports = { getSalaries, exportSalaries, sendTeachingCode, confirmTeachingCode, getSalaryByTeacher, updateSalaryConfig };
