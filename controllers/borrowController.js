const Book = require("../models/bookModel");
const Borrow = require("../models/borrowModel");

exports.borrowBook = async (req, res) => {
  try {
    const { bookId, studentId, borrowedBy, issuedBy, returnDate } = req.body;

    // Validation

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "book not found",
      });
    }

    if (book.status === "OUT") {
      res.status(404).json({
        message: "book is already out",
      });
    }
    book.status = "OUT";
    await book.save();

    const newBorrow = new Borrow({
      bookId,
      studentId,
      returnDate,
      issuedBy,
      borrowedBy,
      status: "OUT",
    });

    const displayBorrow = await Borrow.findById(newBorrow._id)
      .populate("bookId", "title")
      .populate("studentId", "name");
    // Execute Query
    await displayBorrow.save();
    // Send Response
    res.status(201).json({
      status: "success",
      message: "Book borrowed successfully",
      borrow: displayBorrow,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.deleteBorrow = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.status(204).json({
      status: "success",
      data: {
        book: null,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
