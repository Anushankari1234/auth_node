'use client';

import { useState } from 'react';
import type { Todo, TodoFilter } from '@/lib/todos';

const filters: { label: string; value: TodoFilter }[] = [
  { label: 'All tasks', value: 'all' },
  { label: 'To do', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

type TodoListProps = {
  todos: Todo[];
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoList({ todos, filter, onFilterChange, onToggle, onDelete }: TodoListProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const todoToDelete = todos.find((todo) => todo.id === deleteId);

  return (
    <section
      aria-labelledby="task-list-title"
      className="rounded-container bg-card border p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="task-list-title" className="font-heading text-2xl font-semibold">
            Your tasks
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Keep the list honest and the next step clear.
          </p>
        </div>
        <div className="rounded-control bg-muted flex p-1" role="group" aria-label="Filter tasks">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onFilterChange(item.value)}
              aria-pressed={filter === item.value}
              className={[
                'focus:ring-ring min-h-10 rounded-[0.5rem] px-3 text-sm font-medium transition',
                'focus-visible:outline-ring focus:ring-2 focus:outline-none focus-visible:outline-2',
                filter === item.value
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {todos.length === 0 ? (
        <div className="rounded-control bg-background border border-dashed px-6 py-12 text-center">
          <div className="bg-accent text-accent-foreground mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full text-xl">
            ✦
          </div>
          <h3 className="font-heading text-lg font-semibold">A clear page feels good.</h3>
          <p className="text-muted-foreground mx-auto mt-2 max-w-xs text-sm leading-6">
            Add your first task and give your attention somewhere to land.
          </p>
        </div>
      ) : (
        <ul className="divide-y" aria-label="Tasks">
          {todos.map((todo) => (
            <li key={todo.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => onToggle(todo.id)}
                aria-label={todo.completed ? `Reopen ${todo.title}` : `Complete ${todo.title}`}
                className={[
                  'focus:ring-ring mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
                  'focus-visible:outline-ring focus:ring-2 focus:ring-offset-2 focus:outline-none focus-visible:outline-2',
                  todo.completed
                    ? 'border-success bg-success text-primary-foreground'
                    : 'border-muted-foreground/40 hover:border-primary',
                ].join(' ')}
              >
                {todo.completed && (
                  <span aria-hidden="true" className="text-sm">
                    ✓
                  </span>
                )}
              </button>
              <div className="min-w-0 flex-1">
                <p
                  className={`font-medium ${todo.completed ? 'text-muted-foreground line-through' : ''}`}
                >
                  {todo.title}
                </p>
                {todo.details && (
                  <p className="text-muted-foreground mt-1 text-sm leading-5">{todo.details}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDeleteId(todo.id)}
                className={[
                  'rounded-control text-muted-foreground min-h-10 shrink-0 px-2 text-sm transition',
                  'hover:bg-destructive/10 hover:text-destructive focus:ring-ring focus:ring-2',
                  'focus-visible:outline-ring focus:outline-none focus-visible:outline-2',
                ].join(' ')}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      {todoToDelete && (
        <div
          className="bg-foreground/30 fixed inset-0 z-10 flex items-center justify-center p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDeleteId(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="rounded-container bg-card w-full max-w-md p-6 shadow-xl sm:p-8"
          >
            <h2 id="delete-title" className="font-heading text-2xl font-semibold">
              Delete this task?
            </h2>
            <p className="text-muted-foreground mt-3">
              “{todoToDelete.title}” will be removed from your list.
            </p>
            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-control text-muted-foreground hover:bg-muted focus:ring-ring focus-visible:outline-ring min-h-11 px-4 font-medium transition focus:ring-2 focus:outline-none focus-visible:outline-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(todoToDelete.id);
                  setDeleteId(null);
                }}
                className={[
                  'rounded-control bg-destructive text-destructive-foreground focus:ring-ring',
                  'min-h-11 px-4 font-semibold transition hover:opacity-90 focus:ring-2',
                  'focus-visible:outline-ring focus:outline-none focus-visible:outline-2',
                ].join(' ')}
              >
                Delete task
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
