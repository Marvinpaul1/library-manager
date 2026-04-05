const express = require("express");
const borrowController = require("../controllers/borrowController");

const router = express.Router();

router.post("/borrow", borrowController.borrowBook);

router.route("/:id").delete(borrowController.deleteBorrow);

module.exports = router;
