'use client';

import { useState } from 'react';
import { createTodo, type Todo } from '@/lib/todos';

type TodoFormProps = { onAdd: (todo: Todo) => void };

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      onAdd(createTodo(title, details));
      setTitle('');
      setDetails('');
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to add this task.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-container bg-card border p-6 shadow-sm sm:p-8">
      <div className="mb-7">
        <h2 className="font-heading text-2xl font-semibold">Add a task</h2>
        <p className="text-muted-foreground mt-2 text-sm leading-6">
          What would feel good to finish today?
        </p>
      </div>
      <label htmlFor="task-title" className="mb-2 block text-sm font-medium">
        Task title <span className="text-destructive">*</span>
      </label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="e.g. Draft the project brief"
        className={[
          'rounded-control bg-background border px-4 text-base transition outline-none',
          'focus:border-ring focus:ring-ring/20 h-12 w-full focus:ring-2',
          'focus-visible:outline-ring focus-visible:outline-2',
        ].join(' ')}
      />
      <label htmlFor="task-details" className="mt-6 mb-2 block text-sm font-medium">
        Notes <span className="text-muted-foreground font-normal">(optional)</span>
      </label>
      <textarea
        id="task-details"
        value={details}
        onChange={(event) => setDetails(event.target.value)}
        placeholder="Add a little context"
        rows={4}
        className={[
          'rounded-control bg-background w-full resize-none border p-4 text-base transition outline-none',
          'focus:border-ring focus:ring-ring/20 focus:ring-2',
          'focus-visible:outline-ring focus-visible:outline-2',
        ].join(' ')}
      />
      {errorMessage && (
        <p role="alert" className="text-destructive mt-3 text-sm font-medium">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        className={[
          'rounded-control bg-primary text-primary-foreground mt-6 h-12 w-full px-5',
          'font-semibold transition hover:opacity-90 active:scale-[0.98]',
          'focus:ring-2 focus:ring-offset-2 focus:outline-none',
          'focus-visible:outline-ring focus-visible:outline-2',
        ].join(' ')}
      >
        Add task
      </button>
    </form>
  );
}
