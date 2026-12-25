import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'db.json');

const app = express();
const PORT = 3000;

// ===== Хранилище =====
function readTasks() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      console.log('[storage] db.json не найден — возвращаю пустой массив');
      return [];
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error('db.json не содержит массив');
    return data;
  } catch (err) {
    console.error('[storage] Ошибка чтения db.json:', err.message);
    return [];
  }
}

function writeTasks(tasks) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2), 'utf-8');
    console.log(`[storage] Сохранено задач: ${tasks.length}`);
  } catch (err) {
    console.error('[storage] Ошибка записи db.json:', err.message);
    throw err;
  }
}

// ===== Статика =====
app.use(express.static(__dirname));
app.use(express.json());

// ===== API =====
app.get('/api/tasks', (req, res) => {
  const tasks = readTasks();
  res.status(200).json(tasks);
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API не реализован' });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});

/**
 * Генерирует уникальный id с префиксом task_,
 * не совпадающий ни с одним из переданных existingIds.
 */
function generateId(existingIds = []) {
  const existing = new Set(existingIds);
  let id;
  do {
    const random = Math.random().toString(36).slice(2, 10);
    id = `task_${Date.now()}_${random}`;
  } while (existing.has(id));
  return id;
}