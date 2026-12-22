//  ------------------ Part D -------------------

// D2 and B4
export default function renderTask(task) {
  const taskList = document.getElementById("task-list");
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

// D2 and B5
export function updateSummary() {
  const taskList = document.getElementById("task-list");
  const summary = document.getElementById("summary");
  const tasks = taskList.querySelectorAll("li:not([hidden])");
  const completedTasks = taskList.querySelectorAll("li.done:not([hidden])");
  summary.textContent = `${completedTasks.length} of ${tasks.length} done`;
}
