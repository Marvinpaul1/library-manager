// const mongoose = require("mongoose");

// const returnSchema = new mongoose.Schema({
//   bookId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Book",
//     required: true,
//   },
//   borrowedBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Student",
//     required: true,
//   },
//   issuedBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Attendant",
//     required: true,
//   },
//   returnDate: {
//     type: Date,
//     required: true,
//   },

//   status: {
//     type: String,
//     required: true,
//     enum: ["IN", "OUT"],
//     default: "IN",
//   },
// });
// const Return = mongoose.model("Return", returnSchema);

// module.exports = Return;
