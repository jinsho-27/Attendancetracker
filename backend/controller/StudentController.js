const Student = require("../models/Student");

const getStudents =async (req,res) => {
    const students = await Student.find();
    
    res.json(students);
};

const createStudent = async(req,res)=>{
    const student=new Student(req.body);
    const saveStudent =await student.save();

    res.json(saveStudent);
};
// Update student by ID
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, rollno, department } = req.body;

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            { name, rollno, department },
            { new: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(updatedStudent);
    } catch (error) {
        res.status(400).json({ message: 'Error updating student', error });
    }
};

// Delete student by ID
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting student', error });
    }
};
module.exports={
    getStudents,
    createStudent,
    updateStudent,
    deleteStudent,
};