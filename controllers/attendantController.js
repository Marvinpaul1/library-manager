const Attendant = require("../models/attendant");

exports.getAllAttendant = async (req, res) => {
  try {
    const attendants = await Attendant.find(req.body);

    res.status(200).json({
      status: "successful",
      data: {
        attendants,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getAttendant = async (req, res) => {
  try {
    const attendant = await Attendant.findById(req.params.id);

    res.status(200).json({
      status: "successful",
      data: {
        attendant,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createAttendant = async (req, res) => {
  try {
    const newAttendant = await Attendant.create(req.body);

    res.status(201).json({
      status: "success",
      data: {
        attendant: newAttendant,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateAttendant = async (req, res) => {
  try {
    const attendant = await Attendant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    res.status(200).json({
      status: "successful",
      data: {
        attendant,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteAttendant = async (req, res) => {
  try {
    await Attendant.findByIdAndDelete(req.params.id);

    res.status(204).json({
      status: "successful",
      data: {
        attendant: null,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
