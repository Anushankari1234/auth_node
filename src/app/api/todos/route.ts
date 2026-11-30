import { NextResponse } from 'next/server';
import { createTodo, listTodos } from '@/lib/todos';
import { createTodoSchema } from '@/lib/validation';

export async function GET() {
  return NextResponse.json({ todos: await listTodos() });
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = createTodoSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid todo.' },
      { status: 400 }
    );
  }

  const todo = await createTodo(parsed.data);
  return NextResponse.json({ todo }, { status: 201 });
}
