import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

// Статика из корня проекта
app.use(express.static(__dirname));

// Заглушка для /api/* — настоящие роуты добавим в заданиях 3–7
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API не реализован' });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
