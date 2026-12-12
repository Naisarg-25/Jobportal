const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("database connected");
    }
    catch (err) {
        console.log("database connection failed:", err.message)
    }
};

module.exports = connectDb; 