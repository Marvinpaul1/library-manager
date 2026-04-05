const express = require("express");
const borrowController = require("../controllers/borrowController");

const router = express.Router();

router
  .route("/")
  .post(borrowController.borrowBook)
  .get(borrowController.getAllBorrowedBooks);

router.patch("/returnBook/:id", borrowController.returnBook);
module.exports = router;
