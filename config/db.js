const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/course-api");
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.log("DB Connection Error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;