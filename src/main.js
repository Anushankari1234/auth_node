import './style.css';
import { addTodo, clearCompleted, deleteTodo, filterTodos, toggleTodo } from './todos.js';

const STORAGE_KEY = 'focus-todos';
const list = document.querySelector('#todo-list');
const form = document.querySelector('#add-form');
const input = document.querySelector('#new-todo');
const emptyState = document.querySelector('#empty-state');
const emptyTitle = document.querySelector('#empty-title');
const emptyCopy = document.querySelector('#empty-copy');
const filterButtons = document.querySelectorAll('.filter-button');
const clearButton = document.querySelector('#clear-completed');
let todos = loadTodos();
let currentFilter = 'all';

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  const visibleTodos = filterTodos(todos, currentFilter);
  list.innerHTML = visibleTodos.map((todo) => `
    <li class="todo-item ${todo.completed ? 'is-completed' : ''}" data-id="${todo.id}">
      <button class="check-button" type="button" aria-label="${todo.completed ? 'Mark incomplete' : 'Mark complete'}: ${escapeHtml(todo.text)}" aria-pressed="${todo.completed}">
        <span aria-hidden="true">✓</span>
      </button>
      <span class="todo-text">${escapeHtml(todo.text)}</span>
      <button class="delete-button" type="button" aria-label="Delete: ${escapeHtml(todo.text)}"><span aria-hidden="true">×</span></button>
    </li>
  `).join('');

  const active = todos.filter((todo) => !todo.completed).length;
  const completed = todos.length - active;
  document.querySelector('#all-count').textContent = todos.length;
  document.querySelector('#active-count').textContent = active;
  document.querySelector('#completed-count').textContent = completed;
  document.querySelector('#remaining-label').textContent = `${active} ${active === 1 ? 'task' : 'tasks'} left`;
  clearButton.disabled = completed === 0;

  const isEmpty = visibleTodos.length === 0;
  list.hidden = isEmpty;
  emptyState.hidden = !isEmpty;
  if (currentFilter === 'completed' && todos.length > 0) {
    emptyTitle.textContent = 'Nothing done yet';
    emptyCopy.textContent = 'Completed tasks will show up here.';
  } else if (currentFilter === 'active' && todos.length > 0) {
    emptyTitle.textContent = 'All caught up';
    emptyCopy.textContent = 'You have no open tasks right now.';
  } else {
    emptyTitle.textContent = 'A clean slate';
    emptyCopy.textContent = 'Add a task above and make today count.';
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!input.value.trim()) {
    input.focus();
    return;
  }
  todos = addTodo(todos, input.value);
  input.value = '';
  saveTodos();
  render();
  input.focus();
});

list.addEventListener('click', (event) => {
  const item = event.target.closest('.todo-item');
  if (!item) return;
  if (event.target.closest('.check-button')) todos = toggleTodo(todos, item.dataset.id);
  if (event.target.closest('.delete-button')) todos = deleteTodo(todos, item.dataset.id);
  saveTodos();
  render();
});

filterButtons.forEach((button) => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
  render();
}));

clearButton.addEventListener('click', () => {
  todos = clearCompleted(todos);
  saveTodos();
  render();
});

document.querySelector('#date-label').textContent = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date());
render();
