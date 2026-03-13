// middleware/auth.js
const jwt = require("jsonwebtoken");
require("dotenv").config();

const whiteList = ["/register", "/login"];

module.exports = (req, res, next) => {
    // Nếu route trong whiteList thì bỏ qua kiểm tra token
    if (whiteList.includes(req.originalUrl)) {
        return next();
    }

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "No token" });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // => giờ multer có thể lấy req.user.id
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
