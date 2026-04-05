const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema({
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true,
  },
  borrowedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  issuedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Attendant",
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
    required: true,
    enum: ["IN", "OUT"],
    default: "OUT",
  },
});

const Borrow = mongoose.model("Borrow", borrowSchema);

module.exports = Borrow;
