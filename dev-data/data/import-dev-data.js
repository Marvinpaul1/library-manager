const fs = require("fs");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = require("../../app");
const Book = require("../../models/bookModel");
const Author = require("../../models/authorModel");
const Attendant = require("../../models/attendant");
const Student = require("../../models/student");
const Borrow = require("../../models/borrowModel");

dotenv.config({ path: "../../config.env" });

// Connecting DB
mongoose.connect(process.env.DATABASE_LOCAL).then(() => {
  console.log("DB connection successful");
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App running on ${port}...`);
});

// Read the JSON file
const books = JSON.parse(fs.readFileSync(`${__dirname}/book.json`, "utf-8"));
const author = JSON.parse(fs.readFileSync(`${__dirname}/author.json`, "utf-8"));

// Import Data in DB
const importData = async () => {
  try {
    await Author.create(author);
    console.log("Data Successfully Loaded");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

// Delete All Data from Collections
const deleteData = async () => {
  try {
    await Book.deleteMany();
    console.log("Data successfully deleted");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

if (process.argv[2] === "--import") {
  importData();
} else if (process.argv[2] === "--delete") {
  deleteData();
}
