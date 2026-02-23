let tasks = [];
let currentFilter = "all";

function handleAddTask() {
    let input = document.getElementById("taskInput");
    let title = input.value.trim();

    if (title === "") {
        alert("Task cannot be empty!");
        return;
    }

    addTask(title);
    input.value = "";
}

function addTask(title) {
    let task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(task);
    renderTasks(currentFilter);
    updateStats();
}

function deleteTask(id) {
    let index = tasks.findIndex(t => t.id === id);
    tasks.splice(index, 1);

    renderTasks(currentFilter);
    updateStats();
}

function toggleComplete(id) {
    let task = tasks.find(t => t.id === id);
    task.completed = !task.completed;

    renderTasks(currentFilter);
    updateStats();
}

function changeFilter(filter) {
    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    event.target.classList.add("active");

    renderTasks(filter);
}

function renderTasks(filter) {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    } else if (filter === "pending") {
        filteredTasks = tasks.filter(t => !t.completed);
    }

    if (filteredTasks.length === 0) {
        document.getElementById("emptyMessage").style.display = "block";
    } else {
        document.getElementById("emptyMessage").style.display = "none";
    }

    filteredTasks.map(task => {
        let div = document.createElement("div");
        div.className = "task-item";

        if (task.completed) {
            div.classList.add("completed");
        }

        div.innerHTML = `
            <div>
                <input type="checkbox" onchange="toggleComplete(${task.id})"
                ${task.completed ? "checked" : ""}>
                <span>${task.title}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
        `;

        list.appendChild(div);
    });
}

function updateStats() {
    document.getElementById("totalTasks").innerText = tasks.length;

    let completed = tasks.filter(t => t.completed).length; 
    let pending = tasks.filter(t => !t.completed).length;

    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("pendingTasks").innerText = pending;
}
