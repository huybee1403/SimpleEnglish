const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const isAdmin = require("../middleware/isAdmin");
const upload = require("../config/multer");
const authMiddleware = require("../middleware/authMiddleware");
const isAdminOrTeacher = require("../middleware/isAdminOrTeacher");

router.get("/all", isAdmin, userController.getAllUsers);
router.post("/update-account", isAdmin, userController.updateUser);
router.post("/update-account-detail", authMiddleware, upload.single("avatar"), userController.updateUserAccount);
router.delete("/delete/:id", isAdmin, userController.deleteUserById);
router.get("/role/:role", authMiddleware, userController.getUsersByRole);

module.exports = router;
