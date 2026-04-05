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
// const books = JSON.parse(fs.readFileSync(`${__dirname}/book.json`, "utf-8"));
const author = JSON.parse(fs.readFileSync(`${__dirname}/author.json`, "utf-8"));
const student = JSON.parse(
  fs.readFileSync(`${__dirname}/student.json`, "utf-8"),
);
const attendant = JSON.parse(
  fs.readFileSync(`${__dirname}/attendant.json`, "utf-8"),
);

// Import Data in DB
const importBook = async () => {
  try {
    const books = JSON.parse(
      fs.readFileSync(`${__dirname}/book.json`, "utf-8"),
    );
    const bookId = await Promise.all(
      books.map(async (bookData) => {
        const author = await Author.findOne({ name: bookData.authorName });

        if (!author) {
          console.log(`Author not Found: ${bookData.authorName}`);
          return null;
        }

        return {
          ...bookData,
          author: author ? author._id : null,
        };
      }),
    );

    await Book.create(bookId);
    console.log("Data Successfully Loaded");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

const importAuthor = async () => {
  try {
    await Author.create(author);
    console.log("Data Successfully Loaded");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

const importStudent = async () => {
  try {
    await Student.create(student);
    console.log("Data Successfully Loaded");
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

const importAttendant = async () => {
  try {
    await Attendant.create(attendant);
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
  importAuthor();
  importBook();
  importStudent();
  importAttendant();
} else if (process.argv[2] === "--delete") {
  deleteData();
}
