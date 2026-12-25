const list = document.getElementById("taskList");
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const errEl = document.getElementById("error");

let tasks = [];

function escapeHtml(s) {
    if (s === null || s === undefined) return "";
    return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatDate(ts) {
    const d = new Date(ts);
    const pad = n => String(n).padStart(2, "0");
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}


async function fetchWithRetry(url, tries = 3) {
    const delays = [300, 900, 2700];
    for (let i = 0; i < tries; i++) {
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("HTTP " + res.status);
            return await res.json();
        } catch (e) {
            if (i === tries - 1) throw e;
            list.innerHTML = `<li class="empty">Попытка ${i + 2} из ${tries}...</li>`;
            await new Promise(r => setTimeout(r, delays[i]));
        }
    }
}

async function loadTasks() {
    list.innerHTML = `<li class="empty">Загружаем...</li>`;
    try {
        tasks = await fetchWithRetry("/api/tasks");
        render();
    } catch (e) {
        list.innerHTML = `<li class="empty">Ошибка загрузки. Попробуйте позже.</li>`;
        console.error(e);
    }
}

function render() {
    list.innerHTML = "";
    if (tasks.length === 0) {
        list.innerHTML = `<li class="empty">Пока нет задач</li>`;
        return;
    }
    for (const t of tasks) {
        const li = document.createElement("li");
        li.dataset.id = t.id;
        if (t.done) li.classList.add("done");
        li.innerHTML = `
            <input type="checkbox" ${t.done ? "checked" : ""}>
            <span class="task-title">${escapeHtml(t.title)}</span>
            <span class="task-date">${formatDate(t.createdAt)}</span>
            <button class="del">✕</button>
        `;
        li.querySelector(".del").onclick = () => delTask(t.id);
        li.querySelector("input").onchange = () => toggleTask(t);
        list.appendChild(li);
    }
}

async function addTask(title) {
    const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });
    if (!res.ok) throw new Error("Ошибка добавления");
    const task = await res.json();
    tasks.unshift(task);
    render();
}

async function delTask(id) {
    const res = await fetch("/api/tasks/" + id, { method: "DELETE" });
    if (!res.ok) throw new Error("Ошибка удаления");
    tasks = tasks.filter(t => t.id !== id);
    render();
}

async function toggleTask(task) {
    const res = await fetch("/api/tasks/" + task.id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: !task.done })
    });
    if (!res.ok) throw new Error("Ошибка обновления");
    task.done = !task.done;
    render();
}

form.onsubmit = async (e) => {
    e.preventDefault();
    errEl.textContent = "";
    const v = input.value.trim();
    if (!v) {
        errEl.textContent = "Введите задачу";
        return;
    }
    try {
        await addTask(v);
        input.value = "";
        input.focus();
    } catch (e) {
        errEl.textContent = "Ошибка: " + e.message;
    }
};

loadTasks();