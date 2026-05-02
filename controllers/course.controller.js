const Course = require("../models/course.model");


exports.createCourse = async (req, res) => {
    try {
        const { courseName, trainer, duration, fees } = req.body;

        if (!courseName || !trainer || !duration || !fees) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const course = await Course.create(req.body);
        res.status(201).json(course);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getCheapCourses = async (req, res) => {
    try {
        const courses = await Course.find({ fees: { $lt: 5000 } });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};