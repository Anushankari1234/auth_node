import assert from 'node:assert/strict';
import test from 'node:test';
import { createTodo, filterTodos, parseStoredTodos } from './todos';

test('creates a trimmed incomplete todo', () => {
  const todo = createTodo(
    '  Plan the week  ',
    '  Review priorities ',
    new Date('2026-01-01T09:00:00Z')
  );

  assert.equal(todo.title, 'Plan the week');
  assert.equal(todo.details, 'Review priorities');
  assert.equal(todo.completed, false);
});

test('rejects a blank title', () => {
  assert.throws(() => createTodo('   ', ''));
});

test('filters active and completed todos', () => {
  const todos = [
    createTodo('One', '', new Date('2026-01-01T09:00:00Z')),
    { ...createTodo('Two', '', new Date('2026-01-02T09:00:00Z')), completed: true },
  ];

  assert.equal(filterTodos(todos, 'active').length, 1);
  assert.equal(filterTodos(todos, 'completed').length, 1);
  assert.equal(filterTodos(todos, 'all').length, 2);
});

test('ignores malformed stored data', () => {
  assert.deepEqual(parseStoredTodos('{"not":"todos"}'), []);
  assert.deepEqual(parseStoredTodos('not json'), []);
});
