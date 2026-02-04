import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: 'postgres',            // correct username
  host: 'localhost',
  database: 'todo_db',         // your database
  password: 'mypassword123',   // password you just set
  port: 5432,
});

// Routes

// GET all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(tasks.rows);
  } catch (err) {
    console.error(err.message);
  }
});

// POST new task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title } = req.body;
    const newTask = await pool.query(
      'INSERT INTO tasks (title, completed) VALUES ($1, $2) RETURNING *',
      [title, false]
    );
    res.json(newTask.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});

// PUT toggle complete
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;
    const updatedTask = await pool.query(
      'UPDATE tasks SET title=$1, completed=$2 WHERE id=$3 RETURNING *',
      [title, completed, id]
    );
    res.json(updatedTask.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});

// DELETE task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM tasks WHERE id=$1', [id]);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error(err.message);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
