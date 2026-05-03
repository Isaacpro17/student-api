const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// All routes here are prefixed with /api/students (set in app.js)

// POST /api/students
router.post('/', studentController.registerStudent);

// GET /api/students
router.get('/', studentController.listStudents);

// GET /api/students/:id
router.get('/:id', studentController.getStudent);

module.exports = router;