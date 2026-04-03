const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    isbn: {
      type: String,
      unique: true,
    },
    publishDate: Date,
    authors: [
      {
        type: mongoose.Schema.Types.objectId,
        ref: "Author",
        required: true,
      },
    ],
    status: {
      type: String,
      enum: ["IN", "OUT"],
      default: "IN",
    },

    borrowedBy: {
      type: mongoose.Schema.Types.objectId,
      ref: "Student",
    },
    issuedBy: { type: mongoose.Schema.Types.objectId, ref: "Attendant" },
    returnDate: { type: Date, default: null },
  },
  { timestamps: true },
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
