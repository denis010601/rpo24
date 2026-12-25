import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'db.json');

const app = express();
const PORT = 3000;

// ===== Хранилище =====

/**
 * Читает массив задач из db.json.
 * Если файла нет — возвращает пустой массив.
 */
function readTasks() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      console.log('[storage] db.json не найден — возвращаю пустой массив');
      return [];
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) {
      throw new Error('db.json не содержит массив');
    }
    return data;
  } catch (err) {
    console.error('[storage] Ошибка чтения db.json:', err.message);
    return [];
  }
}

/**
 * Сохраняет массив задач в db.json.
 */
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

// ===== Заглушка API (настоящие роуты в заданиях 4–7) =====
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API не реализован' });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
