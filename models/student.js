const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    unique: true,
  },
  studentId: {
    type: String,
    unique: true,
  },
  createdAT: {
    type: Date,
    default: Date.now(),
  },
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
