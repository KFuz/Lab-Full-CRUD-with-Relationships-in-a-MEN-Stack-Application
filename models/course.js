const mongoose = require("mongoose");
const Instructor = require("./instructor");

const reviewsSchema = new mongoose.Schema({
  studentName: { type: String, require: true },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    require: true,
  },
  comment: String,
});

const courseSchema = new mongoose.Schema({
  title: { type: String, require: true },
  description: String,
  price: { type: Number, require: true },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'Instructor' },
  reviews: [reviewsSchema],
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;
