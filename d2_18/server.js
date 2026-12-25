const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DB = path.join(__dirname, "db.json");

app.use(express.json());


app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type");
    next();
});

app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        console.log(`${req.method} ${req.path} ${res.statusCode} ${Date.now() - start}ms`);
    });
    next();
});

app.use(express.static(__dirname));

function readDb() {
    try {
        if (!fs.existsSync(DB)) return [];
        return JSON.parse(fs.readFileSync(DB, "utf-8"));
    } catch (e) {
        console.error("Ошибка чтения БД:", e.message);
        return [];
    }
}

function writeDb(arr) {
    try {
        fs.writeFileSync(DB, JSON.stringify(arr, null, 2));
    } catch (e) {
        console.error("Ошибка записи БД:", e.message);
    }
}

function generateId(existing) {
    let id;
    do {
        id = "task_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    } while (existing.includes(id));
    return id;
}

app.get("/api/tasks", (req, res) => {
    let tasks = readDb();
    const sort = req.query.sort;
    const done = req.query.done;

    if (done === "true") tasks = tasks.filter(t => t.done);
    if (done === "false") tasks = tasks.filter(t => !t.done);

    if (sort === "old") tasks.sort((a, b) => a.createdAt - b.createdAt);
    else tasks.sort((a, b) => b.createdAt - a.createdAt);

    res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
    const { title } = req.body || {};
    if (title === undefined) return res.status(400).json({ error: "title обязателен" });
    if (typeof title !== "string") return res.status(400).json({ error: "title должен быть строкой" });
    if (title.trim() === "") return res.status(400).json({ error: "title не может быть пустым" });
    if (title.trim().length > 200) return res.status(400).json({ error: "title слишком длинный" });

    const tasks = readDb();
    const task = {
        id: generateId(tasks.map(t => t.id)),
        title: title.trim(),
        done: false,
        createdAt: Date.now()
    };
    tasks.push(task);
    writeDb(tasks);
    res.status(201).json(task);
});

app.put("/api/tasks/:id", (req, res) => {
    const tasks = readDb();
    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: "Задача не найдена" });

    const body = req.body || {};
    if (Object.keys(body).length === 0) return res.status(400).json({ error: "Пустое тело" });

    if (body.title !== undefined) {
        if (typeof body.title !== "string" || body.title.trim() === "")
            return res.status(400).json({ error: "Некорректный title" });
        task.title = body.title.trim();
    }
    if (body.done !== undefined) task.done = !!body.done;

    writeDb(tasks);
    res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
    const tasks = readDb();
    const idx = tasks.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Задача не найдена" });
    tasks.splice(idx, 1);
    writeDb(tasks);
    res.json({ ok: true });
});

// Обработка ошибок (пункт 38)
app.use((err, req, res, next) => {
    console.error("Ошибка:", err.stack);
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});