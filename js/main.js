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

// B5
function updateSummary() {
  const tasks = taskList.querySelectorAll("li");
  const completedTasks = taskList.querySelectorAll("li.done");
  summary.textContent = `${completedTasks.length} of ${tasks.length} done`;
}

updateSummary();




//  ---------------- Part C ------------------------

// C1
const charCount = document.getElementById("char-count");

taskInput.addEventListener("input", () => {
  charCount.textContent = `${taskInput.value.length} / 40`;
  charCount.classList.toggle("over", taskInput.value.length > 40);
});




// C2
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (text.length === 0) {
    errorMessage.textContent = "Please enter a task.";
    errorMessage.hidden = false;
    return;
  }

  if (taskInput.value.length > 40) {
    errorMessage.textContent = "Task must be 40 characters or fewer.";
    errorMessage.hidden = false;
    return;
  }

  errorMessage.textContent = "";
  errorMessage.hidden = true;



  // C3
  const task = {
    id: nextTaskId,
    text,
    priority: priority.value,
  };
  nextTaskId += 1;

  renderTask(task);
  updateSummary();
  taskForm.reset();
  charCount.textContent = "0 / 40";
  charCount.classList.remove("over");
});

let nextTaskId = 3;
taskList.replaceChildren();
updateSummary();




// C4
taskList.addEventListener("click", (event) => {
  if (event.target.matches('input[type="checkbox"]')) {
    const task = event.target.closest(".task");
    task.classList.toggle("done", event.target.checked);
    updateSummary();
  }

  if (event.target.matches(".btn-delete")) {
    const task = event.target.closest(".task");
    task.remove();
    updateSummary();
  }
});




// C5
modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((modeButton) => {
      modeButton.classList.remove("active");
    });

    button.classList.add("active");
    const minutes = Number(button.dataset.minutes);
    timeDisplay.textContent = `${String(minutes).padStart(2, "0")}:00`;
  });
});




