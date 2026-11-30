'use client';

import { useState } from 'react';
import type { Todo } from '@/db/schema';

type ApiResult = { error?: string; todo?: Todo };

export function useTodoMutations(initialTodos: Todo[]) {
  const [todos, setTodos] = useState(initialTodos);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function request(path: string, options?: RequestInit) {
    const response = await fetch(path, options);
    const result = (await response.json()) as ApiResult;
    if (!response.ok) throw new Error(result.error ?? 'Could not update your todos.');
    return result;
  }

  async function add(title: string) {
    setPending(true);
    setError('');
    try {
      const result = await request('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (result.todo) setTodos((current) => [result.todo!, ...current]);
      return true;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not add that todo.');
      return false;
    } finally {
      setPending(false);
    }
  }

  async function toggle(todo: Todo) {
    setError('');
    try {
      const result = await request(`/api/todos/${todo.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      if (result.todo)
        setTodos((current) => current.map((item) => (item.id === todo.id ? result.todo! : item)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not update that todo.');
    }
  }

  async function remove(todo: Todo) {
    setPending(true);
    try {
      await request(`/api/todos/${todo.id}`, { method: 'DELETE' });
      setTodos((current) => current.filter((item) => item.id !== todo.id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not delete that todo.');
    } finally {
      setPending(false);
    }
  }

  async function clearCompleted() {
    setPending(true);
    try {
      await Promise.all(
        todos
          .filter((todo) => todo.completed)
          .map((todo) => request(`/api/todos/${todo.id}`, { method: 'DELETE' }))
      );
      setTodos((current) => current.filter((todo) => !todo.completed));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not clear completed todos.');
    } finally {
      setPending(false);
    }
  }

  return { todos, pending, error, add, toggle, remove, clearCompleted };
}
