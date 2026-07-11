const Attendance = require("../models/Attendance");

// Get all attendance records
const getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find().populate(
            "studentid",
            "name rollno department"
        );
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: "Error fetching attendance", error });
    }
};

// Create attendance record
const createAttendance = async (req, res) => {
    try {
        const attendance = new Attendance(req.body);
        const savedAttendance = await attendance.save();

        res.status(201).json(savedAttendance);
    } catch (error) {
        res.status(400).json({ message: "Error creating attendance", error });
    }
};

// Update attendance record by ID
const updateAttendance = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedAttendance = await Attendance.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!updatedAttendance) {
            return res.status(404).json({ message: "Attendance record not found" });
        }

        res.json(updatedAttendance);
    } catch (error) {
        res.status(400).json({ message: "Error updating attendance", error });
    }
};

// Delete attendance record by ID
const deleteAttendance = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedAttendance = await Attendance.findByIdAndDelete(id);

        if (!deletedAttendance) {
            return res.status(404).json({ message: "Attendance record not found" });
        }

        res.json({ message: "Attendance record deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting attendance", error });
    }
};

module.exports = {
    getAttendance,
    createAttendance,
    updateAttendance,
    deleteAttendance
}