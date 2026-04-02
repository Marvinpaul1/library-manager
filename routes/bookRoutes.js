const express = require("express");
const bookController = require("../controllers/bookController");

const router = express.Router();

router
  .route("/")
  .get(bookController.getAllBooks)
  .post(bookController.createBook);

router
  .route("/:id")
  .post(bookController.borrowBook)
  .patch(bookController.returnBook)
  .get(bookController.getBooks)
  .patch(bookController.updateBook)
  .delete(bookController.deleteBook);

module.exports = router;
