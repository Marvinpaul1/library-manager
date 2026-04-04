const express = require("express");
const morgan = require("morgan");

const bookRouter = require("./routes/bookRoutes");
const authorRouter = require("./routes/authorRoutes");
const borrowRouter = require("./routes/bookRoutes");
const studentRouter = require("./routes/studentRoute");
const attendantRouter = require("./routes/attendantRoute");

const app = express();

// middlewares
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
app.use(express.json());

// Routes
app.use("/api/v1/books", bookRouter);
app.use("/api/v1/author", authorRouter);
app.use("/api/v1/borrowbook", borrowRouter);
app.use("/api/v1/student", studentRouter);
app.use("/api/v1/attendant", attendantRouter);

module.exports = app;
