const express = require("express");
const router = express.Router();
const classController = require("../controllers/classController");
const authMiddleware = require("../middleware/authMiddleware");

// GET /api/classes
router.get("/get-class", authMiddleware, classController.getAllClasses);

module.exports = router;
