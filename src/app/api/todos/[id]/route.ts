import { NextResponse } from 'next/server';
import { deleteTodo, updateTodo } from '@/lib/todos';
import { todoIdSchema, updateTodoSchema } from '@/lib/validation';

type RouteContext = { params: Promise<{ id: string }> };

async function getId(context: RouteContext) {
  const { id } = await context.params;
  return todoIdSchema.safeParse(id);
}

export async function PATCH(request: Request, context: RouteContext) {
  const id = await getId(context);
  if (!id.success) return NextResponse.json({ error: 'Invalid todo id.' }, { status: 400 });

  const body: unknown = await request.json().catch(() => null);
  const parsed = updateTodoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid update.' },
      { status: 400 }
    );
  }

  const todo = await updateTodo(id.data, parsed.data);
  if (!todo) return NextResponse.json({ error: 'Todo not found.' }, { status: 404 });
  return NextResponse.json({ todo });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const id = await getId(context);
  if (!id.success) return NextResponse.json({ error: 'Invalid todo id.' }, { status: 400 });

  const deleted = await deleteTodo(id.data);
  if (!deleted) return NextResponse.json({ error: 'Todo not found.' }, { status: 404 });
  return NextResponse.json({ id: deleted.id });
}
