import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret-change-me';

// Middleware
app.use(express.json());
app.use(cors());

// Serve static front-end from project root so the same origin is used
const publicRoot = path.resolve(__dirname, '..');
app.use(express.static(publicRoot));

// Simple JSON file DB
const dbPath = path.join(__dirname, 'data.json');
function ensureDB() {
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ users: [], tasks: [], history: [], counters: { user: 0, task: 0, history: 0 } }, null, 2));
  }
}
function readDB() {
  ensureDB();
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  let mutated = false;
  if (!data.counters || typeof data.counters !== 'object') {
    data.counters = { user: 0, task: 0, history: 0 }; mutated = true;
  }
  if (typeof data.counters.task !== 'number' || !isFinite(data.counters.task)) {
    data.counters.task = 0; mutated = true;
  }
  if (!Array.isArray(data.users)) { data.users = []; mutated = true; }
  if (!Array.isArray(data.tasks)) { data.tasks = []; mutated = true; }
  if (!Array.isArray(data.history)) { data.history = []; mutated = true; }
  if (mutated) fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  return data;
}
function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Helpers
function toPublicUser(u) {
  return { id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.created_at };
}

function toPublicTask(t) {
  return {
    id: t.id,
    title: t.title,
    category: t.category,
    location: t.location,
    description: t.description,
    budget: t.budget,
    username: t.username,
    userId: t.user_id,
    role: t.poster_role,
    createdAt: t.created_at
  };
}

function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization || '';
  const [, token] = auth.split(' ');
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// Auth routes
app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};
    if (!name || !email || !password || !role) return res.status(400).json({ message: 'Missing fields' });
    if (!['client', 'freelancer'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

    const db = readDB();
    const emailKey = String(email).toLowerCase().trim();
    const exists = db.users.find(u => u.email === emailKey);
    if (exists) return res.status(409).json({ message: 'Email already in use' });

    const id = ++db.counters.user;
    const password_hash = bcrypt.hashSync(password, 10);
    const user = { id, name: name.trim(), email: emailKey, password_hash, role, created_at: new Date().toISOString() };
    db.users.push(user);
    db.history.push({ id: ++db.counters.history, user_id: id, action: 'register', details: JSON.stringify({ role }), created_at: new Date().toISOString() });
    writeDB(db);

    return res.status(201).json({ user: toPublicUser(user) });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password, role } = req.body || {};
    if (!email || !password || !role) return res.status(400).json({ message: 'Missing fields' });

    const db = readDB();
    const emailKey = String(email).toLowerCase().trim();
    const user = db.users.find(u => u.email === emailKey);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    if (role !== user.role) return res.status(401).json({ message: 'Role mismatch' });

    const ok = bcrypt.compareSync(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user);
    db.history.push({ id: ++db.counters.history, user_id: user.id, action: 'login', details: JSON.stringify({ via: 'password' }), created_at: new Date().toISOString() });
    writeDB(db);

    return res.json({ token, user: toPublicUser(user) });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

// History endpoints
app.get('/api/history', authMiddleware, (req, res) => {
  const db = readDB();
  const rows = db.history
    .filter(h => h.user_id === req.user.id)
    .sort((a, b) => b.id - a.id)
    .slice(0, 100)
    .map(h => ({ id: h.id, action: h.action, details: safeJson(h.details), createdAt: h.created_at }));
  return res.json({ history: rows });
});

app.post('/api/history', authMiddleware, (req, res) => {
  const db = readDB();
  const { action, details } = req.body || {};
  if (!action) return res.status(400).json({ message: 'Missing action' });
  db.history.push({ id: ++db.counters.history, user_id: req.user.id, action, details: JSON.stringify(details || {}), created_at: new Date().toISOString() });
  writeDB(db);
  return res.status(201).json({ ok: true });
});

function safeJson(v) {
  try { return JSON.parse(v); } catch { return null; }
}

// Tasks
app.get('/api/tasks', (req, res) => {
  const db = readDB();
  const q = String(req.query.q || '').toLowerCase();
  const category = String(req.query.category || '').trim();
  const role = String(req.query.role || '').trim();
  const userId = req.query.userId ? Number(req.query.userId) : undefined;
  const sort = String(req.query.sort || 'recent'); // recent, budget-high, budget-low
  const page = Math.max(1, parseInt(req.query.page || '1', 10));
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || '20', 10)));

  let filtered = db.tasks.filter(t => {
    if (q && !(`${t.title}`.toLowerCase().includes(q) || `${t.description}`.toLowerCase().includes(q))) return false;
    if (category && t.category !== category) return false;
    if (role && t.poster_role !== role) return false;
    if (userId && t.user_id !== userId) return false;
    return true;
  });

  switch (sort) {
    case 'budget-high':
      filtered.sort((a, b) => (b.budget || 0) - (a.budget || 0));
      break;
    case 'budget-low':
      filtered.sort((a, b) => (a.budget || 0) - (b.budget || 0));
      break;
    case 'recent':
    default:
      filtered.sort((a, b) => (new Date(b.created_at)) - (new Date(a.created_at)));
      break;
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const pageItems = filtered.slice(start, start + limit).map(toPublicTask);

  res.json({ tasks: pageItems, page, pageSize: limit, total });
});

app.post('/api/tasks', authMiddleware, (req, res) => {
  try {
    const { title, category, description, budget } = req.body || {};
    if (!title || !category || !description || typeof budget === 'undefined') {
      return res.status(400).json({ message: 'Missing fields' });
    }
    const db = readDB();
    const user = db.users.find(u => u.id === req.user.id);
    if (!user) return res.status(401).json({ message: 'Unauthorized' });

    db.counters.task = (typeof db.counters.task === 'number' && isFinite(db.counters.task)) ? db.counters.task + 1 : 1;
    const id = db.counters.task;
    const created_at = new Date().toISOString();
    const task = {
      id,
      title: String(title).trim(),
      category: String(category).trim(),
      location: 'Your Location, 0 mi',
      description: String(description).trim(),
      budget: Number(budget),
      username: user.name,
      user_id: user.id,
      poster_role: user.role,
      created_at
    };
    db.tasks.push(task);
    db.history.push({ id: ++db.counters.history, user_id: user.id, action: 'post_task', details: JSON.stringify({ id, category }), created_at });
    writeDB(db);
    res.status(201).json({ task: toPublicTask(task) });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Edit a task
app.patch('/api/tasks/:id', authMiddleware, (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, category, description, budget } = req.body || {};
    const db = readDB();
    const idx = db.tasks.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ message: 'Task not found' });
    const task = db.tasks[idx];
    if (task.user_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    if (title) task.title = String(title).trim();
    if (category) task.category = String(category).trim();
    if (description) task.description = String(description).trim();
    if (typeof budget !== 'undefined') task.budget = Number(budget);
    db.history.push({ id: ++db.counters.history, user_id: req.user.id, action: 'edit_task', details: JSON.stringify({ id }), created_at: new Date().toISOString() });
    writeDB(db);
    res.json({ task: toPublicTask(task) });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a task
app.delete('/api/tasks/:id', authMiddleware, (req, res) => {
  try {
    const id = Number(req.params.id);
    const db = readDB();
    const idx = db.tasks.findIndex(t => t.id === id);
    if (idx === -1) return res.status(404).json({ message: 'Task not found' });
    const task = db.tasks[idx];
    if (task.user_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    db.tasks.splice(idx, 1);
    db.history.push({ id: ++db.counters.history, user_id: req.user.id, action: 'delete_task', details: JSON.stringify({ id }), created_at: new Date().toISOString() });
    writeDB(db);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

// SSE notifications (simple demo)
app.get('/api/notifications/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });

  const send = (event, data) => {
    if (event) res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  send(null, { message: `Welcome back!` });

  const heartbeat = setInterval(() => send('ping', { t: Date.now() }), 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
  });
});

// Fallback to index.html for root
app.get('/', (_req, res) => {
  res.sendFile(path.join(publicRoot, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`EzLancing server running at http://localhost:${PORT}`);
});
