import { describe, expect, it } from 'vitest';
import { addTodo, clearCompleted, deleteTodo, filterTodos, toggleTodo } from './todos.js';

const todos = [
  { id: 'one', text: 'Write notes', completed: false },
  { id: 'two', text: 'Ship update', completed: true },
];

describe('todo operations', () => {
  it('adds trimmed non-empty tasks to the front', () => {
    expect(addTodo(todos, '  Plan tomorrow  ', 'new')).toMatchObject([{ id: 'new', text: 'Plan tomorrow', completed: false }, ...todos]);
    expect(addTodo(todos, '   ')).toBe(todos);
  });

  it('toggles and deletes by id without mutating the list', () => {
    expect(toggleTodo(todos, 'one')[0].completed).toBe(true);
    expect(deleteTodo(todos, 'two')).toEqual([todos[0]]);
    expect(todos[0].completed).toBe(false);
  });

  it('filters and clears completed tasks', () => {
    expect(filterTodos(todos, 'active')).toEqual([todos[0]]);
    expect(filterTodos(todos, 'completed')).toEqual([todos[1]]);
    expect(clearCompleted(todos)).toEqual([todos[0]]);
  });
});
