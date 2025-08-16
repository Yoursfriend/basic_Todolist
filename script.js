const taskInput = document.getElementById("taskInput");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

// Load saved tasks from localStorage
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => createTask(task.text, task.time, task.completed));
};

function addTask() {
  const taskText = taskInput.value.trim();
  const time = taskTime.value;

  if (taskText === "") return;

  createTask(taskText, time, false);
  saveTasks();
  taskInput.value = "";
  taskTime.value = "";
}

function createTask(text, time, completed) {
  const li = document.createElement("li");

  const taskContent = document.createElement("span");
  taskContent.classList.add("task-text");
  taskContent.textContent = text;

  if (completed) li.classList.add("completed");

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  const timeTag = document.createElement("span");
  timeTag.classList.add("task-time");
  if (time) timeTag.textContent = `⏰ ${time}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "🗑";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
  };

  li.appendChild(taskContent);
  li.appendChild(timeTag);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("li").forEach(li => {
    const text = li.querySelector(".task-text").textContent;
    const timeEl = li.querySelector(".task-time");
    const time = timeEl ? timeEl.textContent.replace("⏰ ", "") : "";
    tasks.push({ text, time, completed: li.classList.contains("completed") });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
