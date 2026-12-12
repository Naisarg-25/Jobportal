
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadResume,
    getProfile
} = require("../controllers/userController");

router.get("/profile", protect, getProfile);

router.post(
    "/resume",
    protect,
    upload.single("resume"),
    uploadResume
);

module.exports = router;
