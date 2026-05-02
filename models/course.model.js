const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true
    },
    trainer: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        required: true,
        min: [1, "Duration must be greater than 0"]
    },
    fees: {
        type: Number,
        required: true,
        min: [1, "Fees must be greater than 0"]
    }
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);