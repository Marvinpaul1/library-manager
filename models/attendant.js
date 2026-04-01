const mongoose = require("mongoose");

const attendantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  staffId: {
    type: String,
    unique: true,
  },

  createdAT: {
    type: Date,
    default: Date.now(),
  },
});

const Attendant = mongoose.model("Attendant", attendantSchema);

module.exports = Attendant;
