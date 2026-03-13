const userModel = require("../models/userModel");

exports.deleteUserById = async (id) => {
    return await userModel.deleteUserById(id);
};

exports.getUsersByRole = async (role) => {
    try {
        // Gọi model để lấy người dùng theo vai trò
        return await userModel.getUsersByRole(role);
    } catch (err) {
        throw new Error(`Error fetching users with role ${role}: ${err.message}`);
    }
};
