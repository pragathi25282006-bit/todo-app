let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const taskTime = document.getElementById("taskTime").value;

  if (title === "" || description === "") {
    alert("Please fill title and description");
    return;
  }

  const task = {
    id: Date.now(),
    title,
    description,
    taskTime,
    completed: false,
    addedAt: new Date().toLocaleString(),
    completedAt: ""
  };

  tasks.push(task);
  saveTasks();
  clearForm();
  displayTasks();
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("taskTime").value = "";
}

function displayTasks() {
  const pendingDiv = document.getElementById("pendingTasks");
  const completedDiv = document.getElementById("completedTasks");

  pendingDiv.innerHTML = "";
  completedDiv.innerHTML = "";

  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  if (pendingTasks.length === 0) {
    pendingDiv.innerHTML = `<p class="empty">No pending tasks</p>`;
  }

  if (completedTasks.length === 0) {
    completedDiv.innerHTML = `<p class="empty">No completed tasks</p>`;
  }

  pendingTasks.forEach(task => {
    pendingDiv.innerHTML += createTaskCard(task);
  });

  completedTasks.forEach(task => {
    completedDiv.innerHTML += createTaskCard(task);
  });
}

function createTaskCard(task) {
  return `
    <div class="task-card">
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p class="date">Added: ${task.addedAt}</p>
      ${task.taskTime ? `<p class="date">Task Date & Time: ${task.taskTime}</p>` : ""}
      ${task.completed ? `<p class="date">Completed: ${task.completedAt}</p>` : ""}

      <div class="actions">
        ${
          !task.completed
            ? `<button class="complete" onclick="completeTask(${task.id})">Complete</button>`
            : `<button class="complete" onclick="undoTask(${task.id})">Undo</button>`
        }
        <button class="edit" onclick="editTask(${task.id})">Edit</button>
        <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    </div>
  `;
}

function completeTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.completed = true;
      task.completedAt = new Date().toLocaleString();
    }
    return task;
  });

  saveTasks();
  displayTasks();
}

function undoTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.completed = false;
      task.completedAt = "";
    }
    return task;
  });

  saveTasks();
  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  displayTasks();
}

function editTask(id) {
  const task = tasks.find(task => task.id === id);

  const newTitle = prompt("Edit title:", task.title);
  const newDescription = prompt("Edit description:", task.description);

  if (newTitle !== null && newDescription !== null) {
    task.title = newTitle.trim();
    task.description = newDescription.trim();
    saveTasks();
    displayTasks();
  }
}

displayTasks();