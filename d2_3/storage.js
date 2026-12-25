const fs = require("node:fs");
const path = require("node:path");

const file = path.join(__dirname, "db.json");

function readTasks() {
    try {
        const tasks = JSON.parse(fs.readFileSync(file, "utf8"));
        if (!Array.isArray(tasks)) {
            throw new Error("Ожидался массив задач");
        }
        return tasks;
    } catch (error) {
        if (error.code === "ENOENT") return [];
        throw new Error("Не удалось прочитать db.json: " + error.message);
    }
}

function writeTasks(tasks) {
    if (!Array.isArray(tasks)) {
        throw new TypeError("Для записи нужен массив задач");
    }
    try {
        fs.writeFileSync(file, JSON.stringify(tasks, null, 2), "utf8");
    } catch (error) {
        throw new Error("Не удалось записать db.json: " + error.message);
    }
}

module.exports = { readTasks, writeTasks };
