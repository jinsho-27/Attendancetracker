const express = require("express");
const studentRouter = express.Router();

const {
    getStudents,
    createStudent,
    updateStudent,
    deleteStudent,
} = require("../controller/StudentController");

studentRouter.get("/", getStudents);
studentRouter.post("/", createStudent);
studentRouter.put("/:id", updateStudent);
studentRouter.delete("/:id", deleteStudent);

module.exports = studentRouter;