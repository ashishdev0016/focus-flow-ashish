// D3
import { formatTime, minutesToSeconds } from "./utils/time.js";
import renderTask, { updateSummary } from "./tasks.js";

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




// B5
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
});




// C5
modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((modeButton) => {
      modeButton.classList.remove("active");
    });

    button.classList.add("active");
    const minutes = Number(button.dataset.minutes);
    selectedMinutes = minutes;
    stopTimer();
    timeLeft = minutesToSeconds(selectedMinutes);
    timeDisplay.textContent = formatTime(timeLeft);
    statusLine.textContent = "Ready";
    timerPanel.classList.remove("running", "finished");
  });
});



// E1
let selectedMinutes = 25;
let timeLeft = minutesToSeconds(selectedMinutes);
let timerIntervalId = null;
const toastText = document.getElementById("toast-text");
let undoTimeoutId = null;
let deletedTask = null;

function stopTimer() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

start.addEventListener("click", () => {
  if (timerIntervalId !== null) {
    return;
  }

  if (timeLeft === 0) {
    timeLeft = minutesToSeconds(selectedMinutes);
  }

  timerPanel.classList.remove("finished");
  timerPanel.classList.add("running");
  statusLine.textContent = "Focusing…";

  timerIntervalId = setInterval(() => {
    timeLeft -= 1;

    // E3
    if (timeLeft <= 0) {
      timeLeft = 0;
      timeDisplay.textContent = formatTime(timeLeft);
      stopTimer();
      statusLine.textContent = "Time's up! Take a break.";
      timerPanel.classList.remove("running");
      timerPanel.classList.add("finished");
      return;
    }

    timeDisplay.textContent = formatTime(timeLeft);
  }, 1000);
});





// E2
pause.addEventListener("click", () => {
  stopTimer();
  timerPanel.classList.remove("running");
  if (timeLeft > 0) {
    statusLine.textContent = "Paused";
  }
});

reset.addEventListener("click", () => {
  stopTimer();
  timeLeft = minutesToSeconds(selectedMinutes);
  timeDisplay.textContent = formatTime(timeLeft);
  statusLine.textContent = "Ready";
  timerPanel.classList.remove("running", "finished");
});






// E4
taskList.addEventListener("click", (event) => {
  if (!event.target.matches(".btn-delete")) {
    return;
  }

  const task = event.target.closest(".task");
  const taskIndex = Array.from(taskList.children).indexOf(task);

  if (deletedTask !== null) {
    deletedTask.element.remove();
  }

  if (undoTimeoutId !== null) {
    clearTimeout(undoTimeoutId);
  }

  task.hidden = true;
  deletedTask = { element: task, index: taskIndex };
  toastText.textContent = "Task deleted";
  toast.hidden = false;

  undoTimeoutId = setTimeout(() => {
    if (deletedTask !== null) {
      deletedTask.element.remove();
      deletedTask = null;
    }
    toast.hidden = true;
    undoTimeoutId = null;
  }, 5000);

  updateSummary();
});

undo.addEventListener("click", () => {
  if (deletedTask === null) {
    return;
  }

  if (undoTimeoutId !== null) {
    clearTimeout(undoTimeoutId);
    undoTimeoutId = null;
  }

  deletedTask.element.hidden = false;
  const children = Array.from(taskList.children);
  if (deletedTask.index >= children.length) {
    taskList.append(deletedTask.element);
  } else {
    taskList.insertBefore(deletedTask.element, children[deletedTask.index]);
  }

  deletedTask = null;
  toast.hidden = true;
  updateSummary();
});

