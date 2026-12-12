
require("dotenv").config();

const dns = require("node:dns");
const mongoose = require("mongoose");

// Try public DNS resolvers
dns.setServers(["1.1.1.1", "8.8.8.8"]);

async function testConnection() {
    try {
        const records = await dns.promises.resolveSrv(
            "_mongodb._tcp.cluster0.xeqlv9g.mongodb.net"
        );

        console.log("SRV DNS records found:", records);

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Connection failed:");
        console.log(error);
        process.exit(1);
    }
}

testConnection();
