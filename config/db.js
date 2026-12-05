const mongoose = require("mongoose");
const dns = require("node:dns");

// Use the hotspot DNS only during local development.
// Render will use its own default DNS resolver.
if (process.env.NODE_ENV !== "production") {
    dns.setServers(["172.20.10.1"]);
}

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;