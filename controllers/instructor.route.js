const router = require("express").Router();
const Instructor = require("../models/instructor");

router.get("/create", (req, res) => {
  res.render("instructors/create");
});

router.post("/create", async (req, res) => {
  await Instructor.create(req.body);
  res.redirect("/instructors");
});

router.get("/", async (req, res) => {
  const instructors = await Instructor.find();
  res.render("instructors/all", { instructors });
});

router.get("/:id", async (req, res) => {
  const instructor = await Instructor.findById(req.params.id);
  res.render("instructors/details", { instructor });
});

router.post("/delete/:id", async (req, res) => {
  await Instructor.findByIdAndDelete(req.params.id);
  res.redirect("/instructors");
});

module.exports = router;
