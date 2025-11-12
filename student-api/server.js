const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let students = [];

// ➕ Add a new student
app.post('/api/students', (req, res) => {
  const { name, age, year, course } = req.body;
  const id = Date.now().toString();

  if (!name || !age || !year || !course) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const newStudent = { id, name, age, year, course };
  students.push(newStudent);

  res.status(201).json({ message: 'Student added', student: newStudent });
});

// 📋 Get all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
app.get('/', (req, res) => {
  res.send('Student Management API is running');
});
