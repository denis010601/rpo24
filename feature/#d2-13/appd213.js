const API = '/api/tasks';
const listEl = document.getElementById('task-list');
const errorEl = document.getElementById('error');

// Пример начальных задач (если сервер не отдаёт список — замените на fetch GET /api/tasks)
const tasks = [
  { id: 1, title: 'Задача 1' },
  { id: 2, title: 'Задача 2' },
];

function showError(msg) {
  errorEl.textContent = msg;
  setTimeout(() => (errorEl.textContent = ''), 5000);
}

async function deleteTask(id, rowEl) {
  try {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });

    if (!res.ok) {
      let message = `Не удалось удалить задачу (HTTP ${res.status})`;
      try {
        const data = await res.json();
        if (data?.message) message = data.message;
      } catch (_) {}
      throw new Error(message);
    }

    // только после успеха убираем из списка
    rowEl.remove();
  } catch (err) {
    // при ошибке задачу не трогаем
    showError(err.message || 'Ошибка сети при удалении задачи');
  }
}

function renderTasks() {
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;

    const title = document.createElement('span');
    title.textContent = task.title;

    const btn = document.createElement('button');
    btn.textContent = 'Удалить';
    btn.addEventListener('click', () => deleteTask(task.id, li));

    li.append(title, ' ', btn);
    listEl.append(li);
  });
}

renderTasks();