const express = require("express");
const router = express.Router();
const courseController = require("../controllers/course.controller");

router.post("/courses", courseController.createCourse);
router.get("/courses", courseController.getCourses);
router.get("/courses/cheap", courseController.getCheapCourses);
router.get("/courses/:id", courseController.getCourseById);
router.put("/courses/:id", courseController.updateCourse);
router.delete("/courses/:id", courseController.deleteCourse);

module.exports = router;