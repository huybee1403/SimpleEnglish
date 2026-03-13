const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userService = require("../services/userService");

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userModel.getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Error retrieving users" });
    }
};

exports.getUsersByName = async (req, res) => {
    const name = req.query.name;
    if (!name) {
        return res.status(400).json({ message: "Missing name parameter" });
    }

    try {
        const users = await userModel.getUsersByName(name);
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Error filtering users by name" });
    }
};
exports.updateUser = async (req, res) => {
    try {
        const { email, new_password, role } = req.body;

        const hashedPassword = new_password ? await bcrypt.hash(new_password, 10) : null;

        await userModel.updatePasswordAndRoleByEmail(email, hashedPassword, role);
        res.json({ message: "Cập nhật thành công" });
    } catch (err) {
        res.status(500).json({ error: "Update Failed", detail: err.message });
    }
};

exports.updateUserAccount = async (req, res) => {
    try {
        const { id, email, phone_number, date_of_birth, new_password, repassword } = req.body;
        const avatar = req.file ? req.file.filename : undefined;
        const userId = id;

        if (!userId) {
            return res.status(400).json({ message: "Thiếu thông tin người dùng." });
        }

        // 🔹 So sánh mật khẩu mới & nhập lại (nếu có nhập)
        if (new_password && repassword && new_password !== repassword) {
            return res.status(400).json({ message: "Mật khẩu nhập lại không khớp." });
        }

        // 🔹 Lấy thông tin hiện tại
        const currentUser = await userModel.getUserById(userId);
        if (!currentUser) {
            return res.status(404).json({ message: "Không tìm thấy người dùng." });
        }

        // 🔹 Tạo object updates (chỉ field nào có giá trị mới thì update)
        const updates = {
            avatar: avatar ?? currentUser.avatar,
            email: email ?? currentUser.email,
            phone_number: phone_number ?? currentUser.phone_number,
            date_of_birth: date_of_birth ?? currentUser.date_of_birth,
            password: currentUser.password, // giữ nguyên nếu không đổi
        };

        // 🔹 Hash mật khẩu mới nếu có
        if (new_password) {
            updates.password = await bcrypt.hash(new_password, 10);
        }

        // 🔹 Gọi model để cập nhật
        await userModel.updateUserAccount(userId, updates);

        // 🔹 Lấy lại thông tin user mới
        const updatedUser = await userModel.getUserById(userId);

        const isProfileComplete = Boolean(updatedUser.first_name && updatedUser.last_name && updatedUser.phone_number && updatedUser.address && updatedUser.date_of_birth);

        // 🔹 Tạo JWT token mới
        const token = jwt.sign(
            {
                id: updatedUser.id,
                avatar: updatedUser.avatar,
                email: updatedUser.email,
                type: updatedUser.user_type,
                isProfileComplete,
                first_name: updatedUser.first_name,
                last_name: updatedUser.last_name,
                phone_number: updatedUser.phone_number,
                date_of_birth: updatedUser.date_of_birth,
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.EXPIRES_IN }
        );

        res.json({
            message: "Cập nhật người dùng thành công",
            token,
        });
    } catch (err) {
        console.error("❌ Lỗi cập nhật:", err);
        res.status(500).json({ error: "Cập nhật thất bại", detail: err.message });
    }
};

exports.deleteUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await userService.deleteUserById(id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found." });
        }
        res.status(200).json({ message: "Xóa Thành Công." });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ message: "Internal server error." });
    }
};

exports.getUsersByRole = async (req, res) => {
    const { role } = req.params;

    try {
        const users = await userService.getUsersByRole(role);

        if (users.length === 0) {
            return res.status(404).json({ message: `No users found with role ${role}` });
        }

        return res.status(200).json(users);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
