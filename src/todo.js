export const STORAGE_KEY = 'daymark.todos.v1';

export function createTask(title, id = crypto.randomUUID()) {
  return { id, title: title.trim(), completed: false };
}

export function addTask(tasks, title, id) {
  const cleanTitle = title.trim();
  return cleanTitle ? [...tasks, createTask(cleanTitle, id)] : tasks;
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function clearCompleted(tasks) {
  return tasks.filter((task) => !task.completed);
}

export function visibleTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.completed);
  if (filter === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
}

export function loadTasks(storage = globalThis.localStorage) {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter((task) => task && typeof task.id === 'string' && typeof task.title === 'string') : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks, storage = globalThis.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
