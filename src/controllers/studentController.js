const studentModel = require('../models/studentModel');

/**
 * Handles the registration of a new student.
 * Performs a duplicate check on the parent_phone before insertion.
 */
const registerStudent = async (req, res) => {
  try {
    const { name, class: studentClass, parent_phone } = req.body;

    // 1. Duplicate check: verify if a student with this phone already exists
    const existingStudent = await studentModel.findStudentByPhone(parent_phone);
    if (existingStudent) {
      return res.status(409).json({ 
        error: "Student with this phone number already exists" 
      });
    }

    // 2. Create the student record
    const student = await studentModel.createStudent(name, studentClass, parent_phone);
    
    res.status(201).json({
      message: "Student registered",
      student
    });
  } catch (error) {
    console.error("Error in registerStudent:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Retrieves a list of all students ordered by creation date.
 */
const listStudents = async (req, res) => {
  try {
    const students = await studentModel.getAllStudents();
    res.status(200).json({
      students,
      count: students.length
    });
  } catch (error) {
    console.error("Error in listStudents:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Retrieves a single student's details by their ID.
 */
const getStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await studentModel.getStudentById(id);

    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json({ student });
  } catch (error) {
    console.error("Error in getStudent:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  registerStudent,
  listStudents,
  getStudent
};