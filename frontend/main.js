const taskInput = document.getElementById('task-title');
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const API_URL = 'http://127.0.0.1:5000/tasks';

async function loadTasks() {
    taskList.innerHTML = '';
    const res = await fetch(API_URL);
    const tasks = await res.json();

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.onchange = () => toggleCompleted(task.id, checkbox.checked);

        const span = document.createElement('span');
        span.textContent = task.title;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteTask(task.id);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

taskForm.onsubmit = async (e) => {
    e.preventDefault();
    const title = taskInput.value.trim();
    if (!title) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });

    taskInput.value = '';
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadTasks();
}

async function toggleCompleted(id, completed) {
    await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed })
    });
    loadTasks();
}

loadTasks();
