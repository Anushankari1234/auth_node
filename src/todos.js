export function createTodo(text, id = crypto.randomUUID()) {
  return { id, text: text.trim(), completed: false, createdAt: Date.now() };
}

export function addTodo(todos, text, id) {
  const value = text.trim();
  if (!value) return todos;
  return [createTodo(value, id), ...todos];
}

export function toggleTodo(todos, id) {
  return todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
}

export function deleteTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

export function clearCompleted(todos) {
  return todos.filter((todo) => !todo.completed);
}

export function filterTodos(todos, filter) {
  if (filter === 'active') return todos.filter((todo) => !todo.completed);
  if (filter === 'completed') return todos.filter((todo) => todo.completed);
  return todos;
}
