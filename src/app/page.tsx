import { listTodos } from '@/lib/todos';
import { TodoApp } from '@/components/todo-app';

export default async function Home() {
  const todos = await listTodos();
  return <TodoApp initialTodos={todos} />;
}
