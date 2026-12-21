// ------------ Part B --------------

// B1
const today = document.getElementById("today");
const timerPanel = document.getElementById("timer-panel");
const timeDisplay = document.getElementById("time");

const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");

const statusLine = document.getElementById("status");

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const priority = document.getElementById("priority");

const errorMessage = document.getElementById("error");
const summary = document.getElementById("summary");
const taskList = document.getElementById("task-list");
const toast = document.getElementById("toast");
const undo = document.getElementById("undo");




// B2
const modeButtons = document.querySelectorAll(".mode");
console.log(modeButtons.length);




// B3
today.textContent = new Date().toLocaleDateString("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});




// B4
function renderTask(task) {
  const li = document.createElement("li");
  li.classList.add("task");
  li.dataset.id = task.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const text = document.createElement("span");
  text.textContent = task.text;

  const badge = document.createElement("span");
  badge.classList.add("badge", `badge-${task.priority}`);
  badge.textContent = task.priority;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.classList.add("btn-delete");
  deleteButton.textContent = "Delete";

  li.append(checkbox, text, badge, deleteButton);
  taskList.append(li);
}

renderTask({ id: 1, text: "Read chapter 4", priority: "high" });
renderTask({ id: 2, text: "Practice flashcards", priority: "medium" });




// B5
function updateSummary() {
  const tasks = taskList.querySelectorAll("li");
  const completedTasks = taskList.querySelectorAll("li.done");
  summary.textContent = `${completedTasks.length} of ${tasks.length} done`;
}

updateSummary();



