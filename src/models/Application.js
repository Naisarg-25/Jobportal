
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        jobId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true
        },

        status: {
            type: String,
            enum: ["Pending", "Reviewed", "Shortlisted", "Rejected"],
            default: "Pending"
        },

        appliedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

// One application per candidate per job
applicationSchema.index(
    { userId: 1, jobId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);
