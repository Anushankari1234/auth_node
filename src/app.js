import { addTask, clearCompleted, deleteTask, loadTasks, saveTasks, toggleTask, visibleTasks } from './todo.js';

const taskList = document.querySelector('#task-list');
const emptyState = document.querySelector('#empty-state');
const summary = document.querySelector('#task-summary');
const progress = document.querySelector('#progress-label');
const input = document.querySelector('#task-input');
const clearButton = document.querySelector('#clear-completed');
const form = document.querySelector('#add-form');
let tasks = loadTasks();
let filter = 'all';

document.querySelector('#today-label').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date()).toUpperCase();

function commit(nextTasks) {
  tasks = nextTasks;
  saveTasks(tasks);
  render();
}

function render() {
  const shownTasks = visibleTasks(tasks, filter);
  const remaining = tasks.filter((task) => !task.completed).length;
  const completed = tasks.length - remaining;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  summary.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`;
  progress.textContent = `${percent}%`;
  progress.setAttribute('aria-label', `${percent} percent complete`);
  clearButton.hidden = completed === 0;
  emptyState.hidden = shownTasks.length > 0;
  taskList.replaceChildren(...shownTasks.map(taskElement));
}

function taskElement(task) {
  const item = document.createElement('li');
  item.className = `task-item${task.completed ? ' is-complete' : ''}`;

  const check = document.createElement('button');
  check.className = 'check-button';
  check.type = 'button';
  check.setAttribute('aria-label', `${task.completed ? 'Mark incomplete' : 'Complete'}: ${task.title}`);
  check.setAttribute('aria-pressed', String(task.completed));
  check.addEventListener('click', () => commit(toggleTask(tasks, task.id)));

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.title;

  const remove = document.createElement('button');
  remove.className = 'delete-button';
  remove.type = 'button';
  remove.setAttribute('aria-label', `Delete: ${task.title}`);
  remove.textContent = '×';
  remove.addEventListener('click', () => commit(deleteTask(tasks, task.id)));

  item.append(check, text, remove);
  return item;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value;
  const nextTasks = addTask(tasks, title);
  if (nextTasks !== tasks) {
    commit(nextTasks);
    input.value = '';
  }
  input.focus();
});

document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((other) => {
      const active = other === button;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    render();
  });
});

clearButton.addEventListener('click', () => commit(clearCompleted(tasks)));
render();
