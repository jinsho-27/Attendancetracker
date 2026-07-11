const mongoose= require("mongoose");

const attendenceSchema = new mongoose.Schema({
    studentid:{
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref: "Student",
    },
    attendanceDate:{
        type:Date,
        required:[true, 'Please ad a date'],
    },
    status:{
        type:String,
        enum: ['Present','Absent'],
        required:[true, 'Please mark status as Present or Absent'],
    },
},
{
    timestamps: true,
}
);
attendenceSchema.index(
    { studentid: 1, attendanceDate: 1 },
    { unique: true }
);

const Attendance = mongoose.model("Attendance", attendenceSchema);
module.exports = Attendance;