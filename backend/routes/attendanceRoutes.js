
const express = require("express");
const { getAttendance, createAttendance, updateAttendance, deleteAttendance } = require("../controller/attendanceController");
const attendanceRouter = express.Router();

attendanceRouter.get("/", getAttendance);
attendanceRouter.post("/", createAttendance);
attendanceRouter.put("/:id", updateAttendance);
attendanceRouter.delete("/:id", deleteAttendance);

module.exports = attendanceRouter;