const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

const getDashboardMetrics = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const records = await Attendance.find({
      attendanceDate: { $gte: today, $lt: tomorrow },
    });

    const presentToday = records.filter((record) => record.status === 'Present').length;
    const absentToday = records.filter((record) => record.status === 'Absent').length;
    const attendancePercentage = totalStudents > 0 ? Number(((presentToday / totalStudents) * 100).toFixed(1)) : 0;

    res.json({
      totalStudents,
      presentToday,
      absentToday,
      attendancePercentage,
    });
  } catch (error) {
    console.error('Dashboard metrics error:', error);
    res.status(500).json({ message: 'Error fetching dashboard metrics', error });
  }
};

module.exports = {
  getDashboardMetrics,
};
