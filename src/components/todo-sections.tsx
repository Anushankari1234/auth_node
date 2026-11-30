'use client';

import type { Todo } from '@/db/schema';

export function TodoHeader() {
  return (
    <header className="animate-fade-up mb-10">
      <p className="text-primary mb-3 text-sm font-semibold tracking-[0.2em] uppercase">
        A clearer day
      </p>
      <h1 className="font-heading text-foreground text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
        Your todos, in focus.
      </h1>
      <p className="text-muted-foreground mt-4 max-w-xl text-lg leading-8">
        Capture what matters, finish what you can, and keep moving.
      </p>
    </header>
  );
}

export function TodoList({
  todos,
  onToggle,
  onDelete,
}: {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}) {
  return (
    <ul className="divide-border mt-4 divide-y" aria-label="Todos">
      {todos.length === 0 && (
        <li className="text-muted-foreground py-8 text-center">No todos yet.</li>
      )}
      {todos.map((todo) => (
        <li className="flex min-h-16 items-center gap-3 py-3" key={todo.id}>
          <button
            aria-label={`${todo.completed ? 'Mark' : 'Complete'} ${todo.title}`}
            className={`focus:ring-ring focus-visible:outline-ring flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition focus:ring-2 focus-visible:outline-2 ${todo.completed ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground hover:border-primary'}`}
            onClick={() => onToggle(todo)}
            type="button"
          >
            {todo.completed && '✓'}
          </button>
          <span
            className={`min-w-0 flex-1 text-base break-words ${todo.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}
          >
            {todo.title}
          </span>
          <button
            aria-label={`Delete ${todo.title}`}
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus:ring-ring focus-visible:outline-ring rounded-md px-2 py-2 text-sm font-semibold transition focus:ring-2 focus-visible:outline-2"
            onClick={() => onDelete(todo)}
            type="button"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export function DeleteDialog({
  todo,
  pending,
  onCancel,
  onConfirm,
}: {
  todo: Todo;
  pending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="bg-foreground/30 fixed inset-0 z-10 grid place-items-center p-6"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onCancel()}
    >
      <div
        aria-labelledby="delete-title"
        aria-modal="true"
        className="bg-card w-full max-w-md rounded-[var(--radius-container)] p-6 shadow-2xl"
        role="dialog"
      >
        <h2 className="font-heading text-xl font-semibold" id="delete-title">
          Delete this todo?
        </h2>
        <p className="text-muted-foreground mt-2 break-words">
          “{todo.title}” will be permanently removed.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            autoFocus
            className="text-muted-foreground hover:bg-muted rounded-md px-4 py-3 font-semibold"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className="bg-destructive text-destructive-foreground rounded-md px-4 py-3 font-semibold disabled:opacity-50"
            disabled={pending}
            onClick={onConfirm}
            type="button"
          >
            {pending ? 'Deleting…' : 'Delete todo'}
          </button>
        </div>
      </div>
    </div>
  );
}
