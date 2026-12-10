import { beforeEach, describe, expect, it } from 'vitest'
import { loadTodos, saveTodos } from './storage'
import type { Todo } from './types'

const task: Todo = { id: '1', title: 'Ship it', completed: false, createdAt: 1 }

describe('todo storage', () => {
  beforeEach(() => localStorage.clear())

  it('round-trips a todo list in local storage', () => {
    saveTodos([task])
    expect(loadTodos()).toEqual([task])
  })

  it('returns an empty list when stored data is invalid', () => {
    localStorage.setItem('daymark-todos', '{not valid json')
    expect(loadTodos()).toEqual([])
  })
})
