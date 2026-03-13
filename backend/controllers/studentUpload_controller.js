// controllers/studentUpload.controller.js
const studentUploadService = require("../services/studentUpload_service");

exports.uploadStudents = async (req, res) => {
    const classId = req.params.classId;
    const fileBuffer = req.file?.buffer;

    if (!fileBuffer) return res.status(400).json({ message: "No file uploaded" });

    try {
        const result = await studentUploadService.handleUpload(fileBuffer, classId);
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
};
