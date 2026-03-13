const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log(`Directory "${uploadDir}" has been created.`);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Lấy userId từ req (JWT decode sẵn trong middleware auth)
        const userId = req.user?.id || "unknown";

        // Xóa ảnh cũ nếu tồn tại
        const oldFiles = fs.readdirSync(uploadDir).filter((f) => f.startsWith(`user-${userId}`));
        oldFiles.forEach((file) => {
            fs.unlinkSync(path.join(uploadDir, file));
        });

        // Lưu với tên cố định -> luôn replace
        cb(null, `user-${userId}${path.extname(file.originalname)}`);
    },
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error("Only images are allowed"));
        }
    },
});

module.exports = upload;
