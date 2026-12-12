require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoose = require("mongoose");
const Job = require("../models/Job");

const jobs = [
    {
        title: "Node.js Developer Intern",
        company: "Tech Solutions",
        location: "Ahmedabad",
        description: "Develop REST APIs using Node.js.",
        requirements: ["Node.js", "Express", "MongoDB"],
        salary: "10000/month"
    },
    {
        title: "Frontend Developer Intern",
        company: "WebWorks",
        location: "Remote",
        description: "Build responsive websites.",
        requirements: ["HTML", "CSS", "JavaScript"],
        salary: "8000/month"
    },
    {
        title: "Python Developer Intern",
        company: "AI Solutions",
        location: "Gandhinagar",
        description: "Develop applications using Python.",
        requirements: ["Python", "FastAPI", "SQL"],
        salary: "10000/month"
    },
    {
        title: "Full Stack Developer",
        company: "CodeCraft",
        location: "Ahmedabad",
        description: "Work on frontend and backend.",
        requirements: ["React", "Node.js", "MongoDB"],
        salary: "15000/month"
    },
    {
        title: "Software Developer Intern",
        company: "Digital Labs",
        location: "Remote",
        description: "Develop and maintain software.",
        requirements: ["JavaScript", "Git", "DSA"],
        salary: "12000/month"
    }
];

async function seedJobs() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Job.insertMany(jobs);

        console.log("Jobs added successfully");

    } catch (error) {
        console.error("Failed to seed jobs:", error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedJobs();
