const express = require('express');
const db = require('./db');
const app = express();
const PORT = 3000;

app.use(express.json());

// CREATE — add a student
app.post('/students1', (req, res) => {
  const { name, grade } = req.body;
  const stmt = db.prepare('INSERT INTO students (name, grade) VALUES (?, ?)');
  const result = stmt.run(name, grade);
  res.status(201).json({ id: result.lastInsertRowid, name, grade });
});

// READ — get all students
app.get('/students1', (req, res) => {
  const students = db.prepare('SELECT * FROM students').all();
  res.json(students);
});

// READ — get one student by id
app.get('/students1/:id', (req, res) => {
  const students = db.prepare('SELECT * FROM students WHERE id = ?').get(req.params.id);
  if (!student) return res.status(404).json({ error: 'Not found' });
  res.json(student);
});

// UPDATE — change a student's grade
app.put('/students1/:id', (req, res) => {
  const { grade } = req.body;
  db.prepare('UPDATE students SET grade = ? WHERE id = ?').run(grade, req.params.id);
  res.json({ updated: true });
});

// DELETE — remove a student
app.delete('/students1/:id', (req, res) => {
  db.prepare('DELETE FROM students WHERE id = ?').run(req.params.id);
  res.json({ deleted: true });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
