import type { Todo } from './types'

const STORAGE_KEY = 'daymark-todos'

export function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const todos = JSON.parse(saved) as Todo[]
    return Array.isArray(todos) ? todos : []
  } catch {
    return []
  }
}

export function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}
