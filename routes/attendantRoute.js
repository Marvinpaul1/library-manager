const express = require("express");
const attendantController = require("../controllers/attendantController");

const router = express.Router();

router
  .route("/")
  .get(attendantController.getAllAttendant)
  .post(attendantController.createAttendant);

router
  .route("/:id")
  .get(attendantController.getAttendant)
  .patch(attendantController.updateAttendant)
  .delete(attendantController.deleteAttendant);

module.exports = router;
