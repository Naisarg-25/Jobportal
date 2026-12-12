
const Job = require("../models/Job");
const Application = require("../models/Application");

// Apply for job
exports.applyForJob = async (req, res) => {
    try {
        // Check job
        const job = await Job.findOne({
            _id: req.params.jobId,
            isActive: true
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Check resume
        if (!req.user.resume || !req.user.resume.url) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume first"
            });
        }

        // Check existing application
        const existing = await Application.findOne({
            userId: req.user._id,
            jobId: job._id
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: "You already applied for this job"
            });
        }

        // Create application
        const application = await Application.create({
            userId: req.user._id,
            jobId: job._id
        });

        res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            application
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You already applied for this job"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get my applications
exports.getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            userId: req.user._id
        })
        .populate("jobId")
        .sort({ appliedAt: -1 });

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
