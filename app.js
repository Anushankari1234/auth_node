const STORAGE_KEY = "daymark-todos";
const FILTER_KEY = "daymark-filter";

const state = {
  todos: loadTodos(),
  filter: localStorage.getItem(FILTER_KEY) || "all",
};

const elements = {
  form: document.querySelector("#add-form"),
  input: document.querySelector("#new-task"),
  list: document.querySelector("#task-list"),
  empty: document.querySelector("#empty-state"),
  emptyTitle: document.querySelector("#empty-title"),
  emptyDescription: document.querySelector("#empty-description"),
  count: document.querySelector("#task-count"),
  clearCompleted: document.querySelector("#clear-completed"),
  filters: [...document.querySelectorAll("[data-filter]")],
};

function loadTodos() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored.filter(isTodo) : [];
  } catch {
    return [];
  }
}

function isTodo(item) {
  return item && typeof item.id === "string" && typeof item.text === "string" && typeof item.completed === "boolean";
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
}

function visibleTodos() {
  if (state.filter === "active") return state.todos.filter((todo) => !todo.completed);
  if (state.filter === "completed") return state.todos.filter((todo) => todo.completed);
  return state.todos;
}

function render() {
  const todos = visibleTodos();
  const remaining = state.todos.filter((todo) => !todo.completed).length;
  elements.count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  elements.list.replaceChildren(...todos.map(createTodoElement));
  elements.empty.hidden = todos.length > 0;
  elements.emptyTitle.textContent = emptyTitle();
  elements.emptyDescription.textContent = emptyDescription();
  elements.clearCompleted.disabled = !state.todos.some((todo) => todo.completed);

  elements.filters.forEach((button) => {
    const active = button.dataset.filter === state.filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function emptyTitle() {
  if (state.filter === "active" && state.todos.length) return "Nothing outstanding.";
  if (state.filter === "completed") return "No completed tasks yet.";
  return "A clean slate.";
}

function emptyDescription() {
  if (state.filter === "active" && state.todos.length) return "You are all caught up — enjoy the space.";
  if (state.filter === "completed") return "Finish a task and it will appear here.";
  return "Add your first task above and start small.";
}

function createTodoElement(todo) {
  const item = document.createElement("li");
  item.className = `task-item${todo.completed ? " is-complete" : ""}`;
  item.dataset.id = todo.id;

  const check = document.createElement("button");
  check.className = "check-button";
  check.type = "button";
  check.setAttribute("aria-label", `${todo.completed ? "Mark incomplete" : "Mark complete"}: ${todo.text}`);
  check.addEventListener("click", () => toggleTodo(todo.id));

  const label = document.createElement("span");
  label.className = "task-label";
  label.textContent = todo.text;
  label.title = "Double-click to edit";
  label.addEventListener("dblclick", () => beginEdit(item, todo));

  const remove = document.createElement("button");
  remove.className = "delete-button";
  remove.type = "button";
  remove.setAttribute("aria-label", `Delete: ${todo.text}`);
  remove.textContent = "×";
  remove.addEventListener("click", () => removeTodo(todo.id));

  item.append(check, label, remove);
  return item;
}

function addTodo(text) {
  state.todos.unshift({ id: crypto.randomUUID(), text: text.trim(), completed: false });
  saveTodos();
  render();
}

function toggleTodo(id) {
  const todo = state.todos.find((item) => item.id === id);
  if (!todo) return;
  todo.completed = !todo.completed;
  saveTodos();
  render();
}

function removeTodo(id) {
  state.todos = state.todos.filter((todo) => todo.id !== id);
  saveTodos();
  render();
}

function beginEdit(item, todo) {
  const input = document.createElement("input");
  input.className = "edit-input";
  input.type = "text";
  input.maxLength = 120;
  input.value = todo.text;
  input.setAttribute("aria-label", "Edit task");
  item.replaceChildren(input);
  input.focus();
  input.select();

  const finish = (save) => {
    if (save && input.value.trim()) todo.text = input.value.trim();
    saveTodos();
    render();
  };
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") finish(false);
  });
  input.addEventListener("blur", () => finish(true), { once: true });
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!elements.input.value.trim()) return;
  addTodo(elements.input.value);
  elements.form.reset();
  elements.input.focus();
});

elements.filters.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    localStorage.setItem(FILTER_KEY, state.filter);
    render();
  });
});

elements.clearCompleted.addEventListener("click", () => {
  state.todos = state.todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

render();
