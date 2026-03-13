// middlewares/isAdminOrTeacher.js
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ message: "No token provided." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Chỉ cho phép admin hoặc teacher
        if (decoded.type !== "admin" && decoded.type !== "teacher") {
            return res.status(403).json({ message: "Access denied: Admins or Teachers only." });
        }

        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
