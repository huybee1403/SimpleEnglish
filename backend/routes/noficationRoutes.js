const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const NotificationController = require("../controllers/noficationController");

router.get("/all", authMiddleware, NotificationController.getMyNotifications);
router.patch("/read-all", authMiddleware, NotificationController.markAllRead);

module.exports = router;
