import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, clearCompleted, deleteTask, loadTasks, saveTasks, toggleTask, visibleTasks } from '../src/todo.js';

const initial = [
  { id: 'one', title: 'Plan the day', completed: false },
  { id: 'two', title: 'Make coffee', completed: true },
];

test('adds trimmed non-empty tasks', () => {
  assert.deepEqual(addTask([], '  Read a chapter  ', 'new'), [{ id: 'new', title: 'Read a chapter', completed: false }]);
  assert.deepEqual(addTask([], '   ', 'empty'), []);
});

test('toggles and deletes by id', () => {
  const toggled = toggleTask(initial, 'one');
  assert.equal(toggled[0].completed, true);
  assert.deepEqual(deleteTask(toggled, 'two'), [toggled[0]]);
});

test('filters and clears completed tasks', () => {
  assert.deepEqual(visibleTasks(initial, 'active').map((task) => task.id), ['one']);
  assert.deepEqual(visibleTasks(initial, 'completed').map((task) => task.id), ['two']);
  assert.deepEqual(clearCompleted(initial).map((task) => task.id), ['one']);
});

test('persists tasks and handles malformed storage', () => {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  saveTasks(initial, storage);
  assert.deepEqual(loadTasks(storage), initial);
  values.set('daymark.todos.v1', '{invalid');
  assert.deepEqual(loadTasks(storage), []);
});
