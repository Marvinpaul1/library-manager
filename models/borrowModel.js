const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema({
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true,
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  borrowedBy: {
    type: String,
    require: true,
  },
  issuedBy: {
    type: String,
    required: true,
  },
  borrowDate: {
    type: Date,
    default: Date.now,
  },
  returnDate: {
    type: Date,
    required: true,
  },

  status: {
    type: String,
    default: "OUT",
  },
});

const Borrow = mongoose.model("Borrow", borrowSchema);

module.exports = Borrow;
