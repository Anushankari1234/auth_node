'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  filterTodos,
  parseStoredTodos,
  TODO_STORAGE_KEY,
  type Todo,
  type TodoFilter,
} from '@/lib/todos';
import { TodoForm } from '@/components/todo-form';
import { TodoList } from '@/components/todo-list';

export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    void Promise.resolve().then(() => {
      setTodos(parseStoredTodos(window.localStorage.getItem(TODO_STORAGE_KEY)));
      setIsReady(true);
    });
  }, []);

  useEffect(() => {
    if (isReady) window.localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
  }, [isReady, todos]);

  const visibleTodos = useMemo(() => filterTodos(todos, filter), [filter, todos]);
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-10 sm:px-10 sm:py-16"
    >
      <header className="lift-in mb-12 flex items-end justify-between gap-6">
        <div>
          <p className="text-primary mb-3 text-sm font-semibold tracking-[0.18em] uppercase">
            Your day, made lighter
          </p>
          <h1 className="font-heading max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Make space for what matters.
          </h1>
          <p className="text-muted-foreground mt-4 max-w-lg text-lg leading-7">
            A calm place to collect the things you want to move forward.
          </p>
        </div>
        <div className="hidden text-right sm:block">
          <p className="font-heading text-4xl font-semibold tabular-nums">{activeCount}</p>
          <p className="text-muted-foreground text-sm">
            {activeCount === 1 ? 'task' : 'tasks'} to go
          </p>
        </div>
      </header>
      <section
        className="lift-in grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        style={{ animationDelay: '50ms' }}
      >
        <TodoForm onAdd={(todo) => setTodos((currentTodos) => [todo, ...currentTodos])} />
        {!isReady ? (
          <div className="rounded-container bg-card border p-6 shadow-sm sm:p-8">
            <div className="space-y-3" role="status" aria-label="Loading tasks">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-control bg-muted h-16 animate-pulse" />
              ))}
            </div>
          </div>
        ) : (
          <TodoList
            todos={visibleTodos}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={(id) =>
              setTodos((currentTodos) =>
                currentTodos.map((todo) =>
                  todo.id === id ? { ...todo, completed: !todo.completed } : todo
                )
              )
            }
            onDelete={(id) =>
              setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
            }
          />
        )}
      </section>
    </main>
  );
}
