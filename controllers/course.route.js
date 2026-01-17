const router = require("express").Router();
const Course = require("../models/course");
const Instructor = require("../models/instructor");

// Show create course form
router.get("/create", async (req, res) => {
  const instructors = await Instructor.find();
  res.render("courses/create", { instructors });
});

// Create a course
router.post("/create", async (req, res) => {
  await Course.create(req.body);
  res.redirect("/courses");
});

// List all courses
router.get("/", async (req, res) => {
  const courses = await Course.find().populate("instructor");
  res.render("courses/all", { courses });
});

router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id).populate("instructor");
  res.render("courses/details", { course });
});

router.post("/update/:id", async (req, res) => {
  await Course.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/courses/" + req.params.id);
});

router.post("/delete/:id", async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.redirect("/courses");
});



router.post("/:id/reviews", async (req, res) => {
  const course = await Course.findById(req.params.id);
  course.reviews.push(req.body);
  await course.save();
  res.redirect("/courses/" + req.params.id);
});

router.get("/:id/reviews", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.render("courses/reviews", { reviews: course.reviews, course });
});

module.exports = router
