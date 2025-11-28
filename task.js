// Tableau des tâches
let tasks = [];

// Références DOM
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Ajouter une tâche
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter") addTask();
});

function addTask() {
    const text = taskInput.value.trim();
    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
}

// Afficher les tâches
function renderTasks() {
    taskList.innerHTML = "";

    const pending = tasks.filter(t => !t.completed);
    const done = tasks.filter(t => t.completed);

    const sortedTasks = [...pending, ...done];

    sortedTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";
        if(task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <div>
                <button class="toggle-btn">✔</button>
                <button class="delete-btn">✖</button>
            </div>
        `;

        li.querySelector(".toggle-btn").addEventListener("click", () => toggleTask(task.id));
        li.querySelector(".delete-btn").addEventListener("click", () => deleteTask(task.id));

        taskList.appendChild(li);
    });
}

// Marquer comme terminé/non terminé
function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    renderTasks();
}

// Supprimer une tâche
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}
