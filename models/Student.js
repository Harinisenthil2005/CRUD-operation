const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true
  },
  age: {
    type: Number,
    min: [18, "Minimum age is 18"],
    max: [60, "Maximum age is 60"]
  }
});

module.exports = mongoose.model("Student", studentSchema);
