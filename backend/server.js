const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper function to calculate total, average, and status
function formatStudent(student) {
  const total = student.math + student.science + student.english;
  const average = Math.round((total / 3) * 10) / 10;
  const status = average >= 40 ? 'Pass' : 'Fail';
  return { ...student, total, average, status };
}

// Temporary in-memory database (we'll move this to PostgreSQL + Docker soon)
let students = [
  { id: 1, rollNo: '101', name: 'Aarav Sharma', className: '10A', math: 88, science: 92, english: 81 },
  { id: 2, rollNo: '102', name: 'Priya Reddy', className: '10A', math: 75, science: 68, english: 84 },
  { id: 3, rollNo: '103', name: 'Rohan Nair', className: '10B', math: 35, science: 42, english: 38 },
];

// Health check (for Docker & CI/CD)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'School Results API is running' });
});

// Get all student results
app.get('/api/students', (req, res) => {
  res.json(students.map(formatStudent));
});

// Add a new student result
app.post('/api/students', (req, res) => {
  const { rollNo, name, className, math, science, english } = req.body;

  if (!rollNo || !name || !className) {
    return res.status(400).json({ error: 'Roll No, Name, and Class are required' });
  }

  const newStudent = {
    id: Date.now(),
    rollNo: rollNo.trim(),
    name: name.trim(),
    className: className.trim(),
    math: Number(math) || 0,
    science: Number(science) || 0,
    english: Number(english) || 0,
  };

  students.push(newStudent);
  res.status(201).json(formatStudent(newStudent));
});

// Delete a student result
app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  students = students.filter((s) => s.id !== id);
  res.json({ message: 'Student deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});