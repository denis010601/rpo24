import tkinter as tk


def render_tasks():
    task_list.delete(0, tk.END)

    if not tasks:
        task_list.insert(tk.END, "Пока нет задач")
        return

    for task in tasks:
        task_list.insert(tk.END, task)


def add_task():
    task = entry.get().strip()

    if task:
        tasks.append(task)
        entry.delete(0, tk.END)
        render_tasks()


def delete_task():
    selected = task_list.curselection()

    if not selected or not tasks:
        return

    index = selected[0]
    tasks.pop(index)

    render_tasks()


root = tk.Tk()
root.geometry("350x600")

tasks = []

entry = tk.Entry(root)
entry.pack(fill="x", padx=10, pady=5)

tk.Button(root, text="Добавить задачу", command=add_task).pack(pady=5)

task_list = tk.Listbox(root)
task_list.pack(fill="both", expand=True, padx=10, pady=5)

tk.Button(root, text="Удалить задачу", command=delete_task).pack(pady=5)

render_tasks()

root.mainloop()