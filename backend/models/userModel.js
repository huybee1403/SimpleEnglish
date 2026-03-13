const db = require("../config/db");

const createUser = async (email, password, user_type) => {
    return await db.execute("INSERT INTO users (email, password, user_type) VALUES (?, ?, ?)", [email, password, user_type]);
};

const getUserByEmail = async (email) => {
    return await db.execute("SELECT * FROM users WHERE email = ?", [email]);
};

const updatePasswordByEmail = async (email, hashedPassword) => {
    return await db.execute("UPDATE users SET password = ? WHERE email = ?", [hashedPassword, email]);
};

const updatePasswordAndRoleByEmail = async (email, hashedPassword, role) => {
    return await db.execute("UPDATE users SET password = ?, user_type = ? WHERE email = ?", [hashedPassword, role, email]);
};

const updateUser = async (userId, first_name, last_name, phone_number, address, date_of_birth) => {
    return await db.execute("UPDATE users SET first_name = ?, last_name = ?, phone_number = ?, address = ?, date_of_birth = ? WHERE id = ?", [
        first_name,
        last_name,
        phone_number,
        address,
        date_of_birth,
        userId,
    ]);
};

const updateUserAccount = async (userId, updates) => {
    // Lấy dữ liệu hiện tại
    const [rows] = await db.execute(`SELECT * FROM users WHERE id = ?`, [userId]);
    if (rows.length === 0) throw new Error("User not found");
    const current = rows[0];

    // Giữ nguyên giá trị cũ nếu không có dữ liệu mới trong request
    const avatar = updates.avatar ?? current.avatar;
    const email = updates.email ?? current.email;
    const phone_number = updates.phone_number ?? current.phone_number;
    const date_of_birth = updates.date_of_birth ?? current.date_of_birth;
    const password = updates.passwordHash ?? current.password;

    // Cập nhật vào DB
    return await db.execute(
        `UPDATE users 
     SET avatar = ?, email = ?, phone_number = ?, date_of_birth = ?, password = ?
     WHERE id = ?`,
        [avatar, email, phone_number, date_of_birth, password, userId]
    );
};

const updateHeartbeat = async (userId) => {
    return db.execute("UPDATE users SET last_seen = NOW(), is_online = TRUE WHERE id = ?", [userId]);
};

const updateLogout = async (userId) => {
    return db.execute("UPDATE users SET last_seen = NOW(), is_online = FALSE WHERE id = ?", [userId]);
};

const getUserById = async (userId) => {
    const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [userId]);
    if (!rows[0]) return null;
    const { password, ...userWithoutPassword } = rows[0];
    return userWithoutPassword;
};

const getAllUsers = async () => {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows.map((user) => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
};

// const getUsersByName = async (name) => {
//     const searchTerm = `%${name}%`;
//     const [rows] = await db.execute("SELECT * FROM users WHERE first_name LIKE ? OR last_name LIKE ? LIMIT 1", [searchTerm, searchTerm]);
//     if (!rows[0]) return null;
//     const { password, ...userWithoutPassword } = rows[0];
//     return userWithoutPassword;
// };

const deleteUserById = async (id) => {
    const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
    return result;
};

const getUsersByRole = async (role) => {
    const [rows] = await db.execute("SELECT * FROM users WHERE user_type = ?", [role]);
    return rows.map((user) => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
};
const getTeacherById = async (id) => {
    const [rows] = await db.execute("SELECT * FROM users WHERE id = ? AND user_type = 'teacher'", [id]);
    return rows[0] || null;
};

module.exports = {
    createUser,
    getUserByEmail,
    updatePasswordByEmail,
    updateUser,
    updateUserAccount,
    getUserById,
    getAllUsers,
    // getUsersByName,
    updateHeartbeat,
    updateLogout,
    updatePasswordAndRoleByEmail,
    deleteUserById,
    getUsersByRole,
    getTeacherById,
};
