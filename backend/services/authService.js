const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const sendEmail = require("../utils/sendEmail");
require("dotenv").config();

// Đăng ký người dùng mới với email và password
const register = async (email, password, user_type = "student") => {
    const [exists] = await userModel.getUserByEmail(email);
    if (exists.length) throw new Error("Email đã tồn tại");

    const hashedPassword = await bcrypt.hash(password, 10);
    await userModel.createUser(email, hashedPassword, user_type);
};

// Đăng nhập người dùng và trả về token
const login = async (email, password) => {
    const [rows] = await userModel.getUserByEmail(email);
    if (!rows.length) throw new Error("Email không tồn tại");

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Sai mật khẩu");

    // Kiểm tra hoàn thành hồ sơ
    const isProfileComplete = Boolean(user.first_name && user.last_name && user.phone_number && user.address && user.date_of_birth);

    // 👉 Tạo token kèm first_name và last_name
    const token = jwt.sign(
        {
            id: user.id,
            avatar: user.avatar,
            email: user.email,
            type: user.user_type,
            isProfileComplete,
            first_name: user.first_name,
            last_name: user.last_name,
            phone_number: user.phone_number,
            date_of_birth: user.date_of_birth,
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.EXPIRES_IN }
    );

    return token;
};

// Yêu cầu reset mật khẩu
const requestPasswordReset = async (email) => {
    const [user] = await userModel.getUserByEmail(email);
    if (!user.length) throw new Error("Email không tồn tại");

    const payload = { email: user[0].email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });
    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${encodeURIComponent(token)}`;

    await sendEmail.sendResetPasswordEmail(email, resetLink); // Gửi email với liên kết reset mật khẩu
};

// Reset mật khẩu
const resetPassword = async (token, newPassword) => {
    try {
        // 1️⃣ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 2️⃣ Lấy user theo email trong token
        const [rows] = await userModel.getUserByEmail(decoded.email);
        if (!rows.length) {
            throw new Error("Người dùng không tồn tại");
        }

        const user = rows[0];

        // 3️⃣ Không cho đặt lại mật khẩu trùng mật khẩu cũ
        const isSamePassword = await bcrypt.compare(newPassword, user.password);
        if (isSamePassword) {
            throw new Error("Mật khẩu mới phải khác mật khẩu cũ");
        }

        // 4️⃣ Hash mật khẩu mới
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // 5️⃣ Update mật khẩu
        await userModel.updatePasswordByEmail(decoded.email, hashedPassword);

        return {
            success: true,
            message: "Đặt lại mật khẩu thành công",
        };
    } catch (err) {
        throw new Error(err.message || "Token không hợp lệ hoặc đã hết hạn");
    }
};

// Hoàn thiện hồ sơ người dùng sau khi đăng ký
const completeProfile = async (userId, first_name, last_name, phone_number, address, date_of_birth) => {
    await userModel.updateUser(userId, first_name, last_name, phone_number, address, date_of_birth);
};

// Hàm xử lý heartbeat
const handleHeartbeat = async (userId) => {
    try {
        // Cập nhật trạng thái heartbeat cho user trong cơ sở dữ liệu
        await userModel.updateHeartbeat(userId);

        // Truy vấn trạng thái online từ cơ sở dữ liệu
        const user = await userModel.getUserById(userId);

        // Kiểm tra trạng thái online của người dùng
        const isOnline = user.is_online; // Trạng thái online lấy từ DB

        // Trả về thông tin về trạng thái online của người dùng
        return {
            message: "Heartbeat updated",
            is_online: isOnline,
        };
    } catch (error) {
        console.error("Error updating heartbeat or fetching user status:", error);
        throw new Error("Could not update heartbeat or retrieve user status.");
    }
};

// Hàm xử lý logout
const handleLogout = async (userId) => {
    await userModel.updateLogout(userId);
    return { message: "User logged out" };
};

module.exports = {
    register,
    login,
    requestPasswordReset,
    resetPassword,
    completeProfile,
    handleHeartbeat,
    handleLogout,
};
