const pool = require('../config/db');

const createAdmin = async (username, hashedPassword) => {
  // Insert the new admin
  const insertQuery = `
    INSERT INTO admins (username, password)
    VALUES ($1, $2)
    RETURNING id;
  `;
  const insertResult = await pool.query(insertQuery, [username, hashedPassword]);
  const newId = insertResult.rows[0].id;

  // Select safe data to return (excluding password)
  const selectQuery = `
    SELECT id, username, created_at 
    FROM admins 
    WHERE id = $1;
  `;
  const { rows } = await pool.query(selectQuery, [newId]);
  return rows[0];
};

const findAdminByUsername = async (username) => {
  const query = 'SELECT * FROM admins WHERE username = $1;';
  const { rows } = await pool.query(query, [username]);
  return rows[0] || null;
};

module.exports = {
  createAdmin,
  findAdminByUsername
};