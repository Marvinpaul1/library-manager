const Book = require("../models/bookModel");
const Author = require("../models/authorModel");
const Borrow = require("../models/borrowModel");

exports.borrowBook = async (req, res) => {
  try {
    const { bookId, studentId, borrowBy, issuedBy, returnDate } = req.body;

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

    const newBorrow = new Borrow({
      bookId,
      studentId,
      returnDate,
      issuedBy,
      borrowedBy,
      status: "OUT",
    });

    book.status = "Out";

    // Execute Query
    await newBorrow.save();

    // Send Response
    res.status(201).json({
      status: "success",
      message: "Book borrowed successfully",
      newBorrow,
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
    const book = await Book.findById(req.params.id).populate("author");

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
    const { title, isbn, publishDate, author_id } = req.body;

    const author = await Author.findById(author_id);
    if (!author) {
      return res.status(404).json({
        message: "Author not found",
      });
    }

    const newBook = newBook({
      title,
      genre,
      author: author_id,
    });

    await newBook.save();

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
