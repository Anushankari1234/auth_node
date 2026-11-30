import { desc, eq } from 'drizzle-orm';
import { db, schema } from '@/db';
import type { CreateTodoInput, UpdateTodoInput } from './validation';

const { todos } = schema;
const MAX_TODOS = 1000;

export async function listTodos() {
  return db.select().from(todos).orderBy(desc(todos.createdAt)).limit(MAX_TODOS);
}

export async function createTodo(input: CreateTodoInput) {
  const now = new Date();
  const result = await db
    .insert(todos)
    .values({ title: input.title, completed: false, createdAt: now, updatedAt: now })
    .returning();
  return result[0];
}

export async function updateTodo(id: number, input: UpdateTodoInput) {
  const result = await db
    .update(todos)
    .set({ ...input, updatedAt: new Date() })
    .where(eq(todos.id, id))
    .returning();
  return result[0];
}

export async function deleteTodo(id: number) {
  const result = await db.delete(todos).where(eq(todos.id, id)).returning({ id: todos.id });
  return result[0];
}

export async function clearCompletedTodos() {
  return db.delete(todos).where(eq(todos.completed, true)).returning({ id: todos.id });
}
