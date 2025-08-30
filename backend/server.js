import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const projects = [
  { id: 1, title: 'MERN Shop', description: 'Simple e-commerce demo using MERN.' },
  { id: 2, title: 'Chat App', description: 'Realtime chat with Socket.io (demo link placeholder).' },
  { id: 3, title: 'Portfolio', description: 'This very portfolio project starter.' }
];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

app.get('/api/projects', (_req, res) => {
  res.json(projects);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' });
  }
  console.log('New contact:', { name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
