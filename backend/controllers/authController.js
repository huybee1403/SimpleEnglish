const authService = require("../services/authService");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

exports.register = async (req, res) => {
    try {
        const { email, password, user_type } = req.body;
        await authService.register(email, password, user_type);
        res.status(200).json({
            message: "Đăng ký thành công. Vui lòng đăng nhập để hoàn tất hồ sơ.",
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const token = await authService.login(email, password);
        res.json({ token, message: "Đăng nhập thành công" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Yêu cầu reset mật khẩu
exports.requestReset = async (req, res) => {
    try {
        await authService.requestPasswordReset(req.body.email);
        res.json({ message: "Kiểm tra email để đặt lại mật khẩu" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Reset mật khẩu
exports.resetPassword = async (req, res) => {
    try {
        const { token, new_password } = req.body;

        if (!token || !new_password) {
            return res.status(400).json({
                message: "Thiếu token hoặc mật khẩu mới",
            });
        }

        await authService.resetPassword(token, new_password);

        res.json({
            message: "Đặt lại mật khẩu thành công",
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
        });
    }
};

// Hoàn thiện hồ sơ người dùng
exports.completeProfile = async (req, res) => {
    try {
        const { first_name, last_name, phone_number, address, date_of_birth } = req.body;
        const userId = req.user.id;

        await authService.completeProfile(userId, first_name, last_name, phone_number, address, date_of_birth);

        const updatedUser = await userModel.getUserById(userId);

        const isProfileComplete = Boolean(updatedUser.first_name && updatedUser.last_name && updatedUser.phone_number && updatedUser.address && updatedUser.date_of_birth);

        const token = jwt.sign(
            {
                id: updatedUser.id,
                email: updatedUser.email,
                type: updatedUser.user_type,
                isProfileComplete,
                first_name: updatedUser.first_name,
                last_name: updatedUser.last_name,
                address: updatedUser.address,
                phone_number: updatedUser.phone_number,
                date: updatedUser.date_of_birth,
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.EXPIRES_IN }
        );

        res.status(200).json({ message: "Cập nhật hồ sơ thành công", token });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Xử lý tính năng status on/off
exports.heartbeat = async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ message: "Thiếu userId" });
    }

    try {
        const result = await authService.handleHeartbeat(userId);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi server" });
    }
};

// API xử lý logout
exports.logout = async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ message: "Thiếu userId" });
    }

    try {
        const result = await authService.handleLogout(userId);
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi server" });
    }
};
