const mongoose = require("mongoose");

const instructorSchema = new mongoose.Schema({
  name: { type: String, require: true },
  email: { type: String, require: true, unique: true },
  yearsOfExperience: { type: Number, require: true },
});

const Instructor = mongoose.model("Instructor", instructorSchema);

module.exports = Instructor;
