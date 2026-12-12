
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    applyForJob,
    getMyApplications
} = require("../controllers/applicationController");

// Apply for a job
router.post("/:jobId", protect, applyForJob);

// View my applications
router.get("/my", protect, getMyApplications);

module.exports = router;
