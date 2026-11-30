'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import type { Todo } from '@/db/schema';
import { DeleteDialog, TodoHeader, TodoList } from './todo-sections';
import { useTodoMutations } from './use-todo-mutations';

type Filter = 'all' | 'active' | 'completed';
const filters: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export function TodoApp({ initialTodos }: { initialTodos: Todo[] }) {
  const { todos, pending, error, add, toggle, remove, clearCompleted } =
    useTodoMutations(initialTodos);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [deleting, setDeleting] = useState<Todo | null>(null);
  const visibleTodos = useMemo(
    () =>
      todos.filter(
        (todo) => filter === 'all' || (filter === 'completed' ? todo.completed : !todo.completed)
      ),
    [filter, todos]
  );
  const activeCount = todos.filter((todo) => !todo.completed).length;

  async function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    if (await add(title)) setTitle('');
  }

  useEffect(() => {
    if (!deleting) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setDeleting(null);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [deleting]);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12 sm:py-20">
      <TodoHeader />
      <section
        className="animate-fade-up bg-card ring-foreground/10 rounded-[var(--radius-container)] p-4 shadow-lg ring-1 sm:p-6"
        aria-labelledby="todo-list-heading"
      >
        <h2 id="todo-list-heading" className="sr-only">
          Todo list
        </h2>
        <form className="flex gap-3" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="new-todo">
            New todo
          </label>
          <input
            className="border-border bg-background focus:border-primary focus:ring-ring/30 focus-visible:outline-ring min-h-12 min-w-0 flex-1 rounded-md border px-4 text-base transition focus:ring-2 focus-visible:outline-2"
            id="new-todo"
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs doing?"
            value={title}
          />
          <button
            className="bg-primary text-primary-foreground focus-visible:outline-ring min-h-12 rounded-md px-5 font-semibold transition hover:brightness-95 focus-visible:outline-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={pending}
            type="submit"
          >
            {pending ? 'Adding…' : 'Add todo'}
          </button>
        </form>
        {error && (
          <p className="text-destructive mt-3 text-sm" role="alert">
            {error}
          </p>
        )}
        <div className="border-border mt-8 flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div className="flex gap-1" role="tablist" aria-label="Todo filters">
            {filters.map((item) => (
              <button
                className={`focus-visible:outline-ring rounded-md px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 ${filter === item.value ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                key={item.value}
                onClick={() => setFilter(item.value)}
                role="tab"
                aria-selected={filter === item.value}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="text-muted-foreground text-sm">
            {activeCount} {activeCount === 1 ? 'todo' : 'todos'} left
          </span>
        </div>
        {visibleTodos.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-3xl" aria-hidden="true">
              ✓
            </p>
            <h3 className="font-heading mt-4 text-xl font-semibold">
              {todos.length === 0 ? 'A clean slate.' : 'Nothing in this view.'}
            </h3>
            <p className="text-muted-foreground mt-2">
              {todos.length === 0
                ? 'Add a todo above and make today count.'
                : 'Try another filter to see your list.'}
            </p>
          </div>
        ) : (
          <TodoList todos={visibleTodos} onToggle={toggle} onDelete={setDeleting} />
        )}
        {todos.some((todo) => todo.completed) && (
          <button
            className="text-muted-foreground hover:text-foreground focus-visible:outline-ring mt-5 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 disabled:opacity-50"
            disabled={pending}
            onClick={clearCompleted}
            type="button"
          >
            Clear completed
          </button>
        )}
      </section>
      <p className="text-muted-foreground mt-6 text-center text-sm">
        Saved locally on this device.
      </p>
      {deleting && (
        <DeleteDialog
          todo={deleting}
          pending={pending}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => {
            await remove(deleting);
            setDeleting(null);
          }}
        />
      )}
    </main>
  );
}
