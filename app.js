const STORAGE_KEY = "rishabh-rawat-tasks";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const clearCompletedButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(task =>
      task && typeof task.id === "number" &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    ) : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    count.textContent = "Storage unavailable in this browser";
  }
}

function renderTasks() {
  list.replaceChildren();

  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = task.done ? "task-item done" : "task-item";
    item.dataset.id = String(task.id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task complete");

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete task");

    item.append(checkbox, label, deleteButton);
    list.append(item);
  });

  const remaining = tasks.filter(task => !task.done).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  empty.hidden = visibleTasks.length > 0;
  empty.textContent = tasks.length === 0
    ? "Nothing here yet. Add your first task above."
    : "No tasks match this filter.";
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }
  tasks.push({ id: Date.now(), text, done: false });
  input.value = "";
  currentFilter = "all";
  saveTasks();
  renderTasks();
  input.focus();
});

list.addEventListener("change", event => {
  if (!event.target.classList.contains("task-check")) return;
  const item = event.target.closest(".task-item");
  const id = Number(item.dataset.id);
  tasks = tasks.map(task => task.id === id
    ? { ...task, done: event.target.checked }
    : task
  );
  saveTasks();
  renderTasks();
});

list.addEventListener("click", event => {
  if (event.target.dataset.action !== "delete") return;
  const item = event.target.closest(".task-item");
  const id = Number(item.dataset.id);
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();
