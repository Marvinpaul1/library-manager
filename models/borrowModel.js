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
    enum: ["IN", "OUT", "Returned"],
    default: "OUT",
  },
  active: {
    type: Boolean,
    default: true,
    select: false,
  },
});

borrowSchema.set("toJSON", { virtuals: true });
borrowSchema.set("toObject", { virtuals: true });

borrowSchema.virtual("Book past return date").get(function () {
  if (!this.returnDate || this.status === "Returned") return false;
  return Date.now() > this.returnDate;
});
const Borrow = mongoose.model("Borrow", borrowSchema);

module.exports = Borrow;
