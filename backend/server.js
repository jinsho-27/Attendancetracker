const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRouter = require("./routes/StudentRoutes");
const attendanceRouter = require("./routes/attendanceRoutes");
const dashboardRouter = require("./routes/dashboardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
    .connect("mongodb://127.0.0.1:27017/attendencetracker")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

app.use("/api/students/", studentRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/dashboard", dashboardRouter);

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});