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
    await newBorrow.save();
    const displayBorrow = await Borrow.findById(newBorrow._id)
      .populate("bookId", "title")
      .populate("borrowedBy", "name")
      .populate("issuedBy", "name");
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

exports.getAllBorrowedBooks = async (req, res) => {
  try {
    const borrowedBooks = await Borrow.find(req.body);

    res.status(200).json({
      status: "successful",
      data: {
        borrowedBooks,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.returnBook = async (req, res) => {
  console.log("Allowed Enum:", Borrow.schema.path("status").enumValues);

  try {
    const borrow = await Borrow.findById(req.params.id);

    if (!borrow) {
      res.status(404).json({
        message: "Borrow Record not found",
      });
    }

    if (borrow.status === "IN") {
      res.status(404).json({
        message: "Book is Already returned",
      });
    }

    const book = await Book.findById(borrow.bookId);
    if (book) {
      book.status = "IN";
      await book.save();
    }
    borrow.status = "Returned";
    await borrow.save();
    const displayReturned = await Borrow.findById(borrow._id)
      .populate("bookId", "title")
      .populate("borrowedBy", "name")
      .populate("issuedBy", "name");
    // Execute Query
    await displayReturned.save();
    // Delete Borrow record
    await Borrow.findByIdAndDelete(req.params.id, {
      active: false,
      status: "Returened",
    });

    // Send Response
    res.status(200).json({
      status: "Success",
      message: "Book returned successfully",
      data: displayReturned,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};
