import { FormEvent, useEffect, useMemo, useState } from 'react'
import { loadTodos, saveTodos } from './storage'
import type { Filter, Todo } from './types'

const starterTodos: Todo[] = [
  { id: 'welcome-1', title: 'Make today count', completed: false, createdAt: 1 },
  { id: 'welcome-2', title: 'Take a real lunch break', completed: false, createdAt: 2 },
  { id: 'welcome-3', title: 'Clear the small things', completed: true, createdAt: 3 },
]

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = loadTodos()
    return saved.length ? saved : starterTodos
  })
  const [filter, setFilter] = useState<Filter>('all')
  const [newTitle, setNewTitle] = useState('')

  useEffect(() => saveTodos(todos), [todos])

  const remaining = todos.filter((todo) => !todo.completed).length
  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [filter, todos])

  function addTodo(event: FormEvent) {
    event.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setTodos((current) => [
      { id: crypto.randomUUID(), title, completed: false, createdAt: Date.now() },
      ...current,
    ])
    setNewTitle('')
  }

  function toggleTodo(id: string) {
    setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  function removeTodo(id: string) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.completed))
  }

  return (
    <main className="shell">
      <section className="app-card" aria-labelledby="page-title">
        <header className="hero">
          <div className="eyebrow"><span className="sun" aria-hidden="true">✦</span> DAYMARK</div>
          <div className="hero-row">
            <div>
              <h1 id="page-title">A little more<br /><em>done</em> today.</h1>
              <p className="subtitle">Keep your focus close. The rest can wait.</p>
            </div>
            <div className="date-card"><span>YOUR DAY</span><strong>{new Date().toLocaleDateString(undefined, { weekday: 'short' }).toUpperCase()}</strong><small>{new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</small></div>
          </div>
        </header>

        <form className="add-form" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="new-todo">Add a task</label>
          <input id="new-todo" value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="What needs your attention?" />
          <button className="add-button" type="submit" aria-label="Add task">＋</button>
        </form>

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter tasks">
            {(['all', 'active', 'completed'] as Filter[]).map((option) => <button key={option} className={filter === option ? 'filter active' : 'filter'} onClick={() => setFilter(option)} type="button">{option[0].toUpperCase() + option.slice(1)}</button>)}
          </div>
          <span className="count">{remaining} {remaining === 1 ? 'thing' : 'things'} left</span>
        </div>

        <div className="todo-list" aria-live="polite">
          {visibleTodos.length ? visibleTodos.map((todo) => <article className={todo.completed ? 'todo completed' : 'todo'} key={todo.id}>
            <button className="check" onClick={() => toggleTodo(todo.id)} aria-label={todo.completed ? `Mark ${todo.title} active` : `Complete ${todo.title}`} type="button">{todo.completed && '✓'}</button>
            <span className="todo-title">{todo.title}</span>
            <button className="delete" onClick={() => removeTodo(todo.id)} aria-label={`Delete ${todo.title}`} type="button">×</button>
          </article>) : <div className="empty"><span aria-hidden="true">☼</span><p>Nothing here yet.</p><small>Enjoy the quiet, or add a new task above.</small></div>}
        </div>

        <footer className="footer">
          <span>{todos.length} total {todos.length === 1 ? 'task' : 'tasks'}</span>
          <button onClick={clearCompleted} type="button" disabled={!todos.some((todo) => todo.completed)}>Clear completed</button>
        </footer>
      </section>
      <p className="privacy-note"><span aria-hidden="true">⌁</span> Your list stays on this device.</p>
    </main>
  )
}

export default App
