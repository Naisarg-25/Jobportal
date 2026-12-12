
const Job = require("../models/Job");
// Get all jobs
exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ isActive: true });

        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single job
exports.getJobById = async (req, res) => {
    try {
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

        res.status(200).json({
            success: true,
            job
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
