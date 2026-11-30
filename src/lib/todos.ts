export const TODO_STORAGE_KEY = 'revolte-todos';

export type Todo = {
  id: string;
  title: string;
  details: string;
  completed: boolean;
  createdAt: string;
};

export type TodoFilter = 'all' | 'active' | 'completed';

export function createTodo(title: string, details: string, now = new Date()): Todo {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    throw new Error('A task title is required.');
  }

  return {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    title: cleanTitle,
    details: details.trim(),
    completed: false,
    createdAt: now.toISOString(),
  };
}

export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  if (filter === 'active') return todos.filter((todo) => !todo.completed);
  if (filter === 'completed') return todos.filter((todo) => todo.completed);
  return todos;
}

export function parseStoredTodos(value: string | null): Todo[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTodo);
  } catch {
    return [];
  }
}

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== 'object') return false;
  const todo = value as Record<string, unknown>;
  return (
    typeof todo.id === 'string' &&
    typeof todo.title === 'string' &&
    typeof todo.details === 'string' &&
    typeof todo.completed === 'boolean' &&
    typeof todo.createdAt === 'string'
  );
}
