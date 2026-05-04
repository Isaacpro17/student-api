const pool = require('../config/db');

const createStudent = async (name, studentClass, parentPhone) => {
  const query = `
    INSERT INTO students (name, class, parent_phone)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;
  const values = [name, studentClass, parentPhone];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

const getAllStudents = async () => {
  const query = 'SELECT * FROM students ORDER BY created_at DESC;';
  const { rows } = await pool.query(query);
  return rows;
};

const getStudentById = async (id) => {
  const query = 'SELECT * FROM students WHERE id = $1;';
  const { rows } = await pool.query(query, [id]);
  return rows[0] || null;
};

const findStudentByPhone = async (parentPhone) => {
  const query = 'SELECT * FROM students WHERE parent_phone = $1;';
  const { rows } = await pool.query(query, [parentPhone]);
  return rows[0] || null;
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  findStudentByPhone
};