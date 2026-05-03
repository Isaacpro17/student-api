const express = require('express');
const studentRoutes = require('./routes/studentRoutes');
// Stub import for authRoutes since it is mounted below
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);
app.use('/api/auth', authRoutes);

module.exports = app;