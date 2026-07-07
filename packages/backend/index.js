const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuid } = require('uuid');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const demoAuth = require('./authDemoMiddleware');

const DB_FILE = path.join(__dirname, 'data.db');
const db = new sqlite3.Database(DB_FILE);

// Initialize tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    employer TEXT,
    title TEXT,
    job_type TEXT,
    description TEXT,
    salary_min INTEGER,
    salary_max INTEGER,
    start_date TEXT,
    location TEXT,
    created_at TEXT
  )`);
});

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Public: list jobs
app.get('/api/jobs', (req, res) => {
  const { job_type, q } = req.query;
  let sql = 'SELECT * FROM jobs';
  const params = [];
  if (job_type) {
    sql += ' WHERE LOWER(job_type) = LOWER(?)';
    params.push(job_type);
  }
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Protected: create job (requires demo PIN)
app.post('/api/jobs', demoAuth, (req, res) => {
  const { employer, title, job_type, description, salary_min, salary_max, start_date, location } = req.body;
  const id = uuid();
  const created_at = new Date().toISOString();
  const stmt = db.prepare(`INSERT INTO jobs (id, employer, title, job_type, description, salary_min, salary_max, start_date, location, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)`);
  stmt.run(id, employer, title, job_type, description, salary_min || 0, salary_max || 0, start_date || null, location || null, created_at, function(err){
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id, employer, title, job_type, description, salary_min, salary_max, start_date, location, created_at });
  });
});

app.get('/api/me', demoAuth, (req, res) => {
  res.json({ user: req.user });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Wendell Job API running on port ${PORT}`));
