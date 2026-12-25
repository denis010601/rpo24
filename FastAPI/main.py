from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from fastapi import Request
from pydantic import BaseModel
import sqlite3

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")


# Создание базы данныхdef init_db():
    conn = sqlite3.connect("tasks.db")

    conn.execute("""
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            done BOOLEAN DEFAULT 0
        )
    """)

    conn.commit()
    conn.close()


init_db()


# Модель обновления задачиclass TaskUpdate(BaseModel):
    Done: bool# Получение всех задач@app.get("/api/tasks")def get_tasks():
    conn = sqlite3.connect("tasks.db")
    conn.row_factory = sqlite3.Row

    tasks = conn.execute("SELECT * FROM tasks").fetchall()

    conn.close()

    return [dict(task) for task in tasks]


# Переключение статуса задачи@app.put("/api/tasks/{task_id}")def update_task(task_id: int, task: TaskUpdate):
    conn = sqlite3.connect("tasks.db")

    cursor = conn.execute(
        "UPDATE tasks SET done = ? WHERE id = ?",
        (task.Done, task_id)
    )

    conn.commit()

    if cursor.rowcount == 0:
        conn.close()
        raise HTTPException(
            status_code=404,
            detail="Задача не найдена"
        )

    conn.close()

    return {
        "id": task_id,
        "Done": task.Done,
        "message": "Статус задачи обновлён"
    }


# Добавление задачи@app.post("/api/tasks")def add_task(title: str):
    conn = sqlite3.connect("tasks.db")

    cursor = conn.execute(
        "INSERT INTO tasks (title, done) VALUES (?, ?)",
        (title, False)
    )

    task_id = cursor.lastrowid

    conn.commit()
    conn.close()

    return {
        "id": task_id,
        "title": title,
        "Done": False
    }


# Главная страница@app.get("/", response_class=HTMLResponse)def index(request: Request):
    return templates.TemplateResponse(
        "index.html",
        {"request": request}
    )