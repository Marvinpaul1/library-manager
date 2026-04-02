const Book = require("../models/bookModel");

exports.borrowBook = async (req, res) => {
  try {
    const { studendId, attendantId, returnDate } = req.body;

    // Validation

    const bookId = req.param.id;
    const book = await Book.findById(bookId);

    if (!book) {
      res.status(404).json({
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
    book.borrowBy = "studentId";
    book.returnDate = "returnDate";

    // Execute Query
    await book.save();

    // Send Response
    res.status(200).json({
      status: "success",
      message: "book borrowed successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const studendId = req.body;

    const bookId = req.param.id;
    const book = await Book.findById(bookId);

    if (book.status === "IN") {
      res.status(400).json({
        message: "book has already been returned",
      });
    }

    book.status = "IN";
    book.borrowBy = "";
    book.issuedBy = "";
    book.returnDate = "";

    await book.save();
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: "err.message",
    });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    // Sorting
    const queryObj = { ...req.query };

    let query = Book.find(JSON.parse(queryStr));
    let queryStr = JSON.stringify(queryObj);

    if (req.query.sort) {
      const sortBy = req.query.sort.split(",").join(" ");
      query = query.sort(sortBy);
    } else {
      query = query.sort("createdAT");
    }

    const books = await query;

    // SEND RESPONSE
    res.status(200).json({
      status: "success",
      results: books.length,
      data: {
        books,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);

    res.status(201).json({
      status: "sucess",
      data: {
        book: newBook,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      returnValidators: true,
    });

    res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteBook = async (req, res) => {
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
