import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { POST } from '@/app/api/todos/route';
import { createTodoSchema, updateTodoSchema } from './validation';

describe('todo validation', () => {
  it('accepts a trimmed title', () => {
    assert.deepEqual(createTodoSchema.parse({ title: '  Buy groceries  ' }), {
      title: 'Buy groceries',
    });
  });

  it('rejects empty and oversized titles', () => {
    assert.equal(createTodoSchema.safeParse({ title: '   ' }).success, false);
    assert.equal(createTodoSchema.safeParse({ title: 'x'.repeat(201) }).success, false);
  });

  it('requires an update field', () => {
    assert.equal(updateTodoSchema.safeParse({}).success, false);
    assert.equal(updateTodoSchema.safeParse({ completed: true }).success, true);
  });

  it('rejects an invalid route payload', async () => {
    const response = await POST(
      new Request('http://localhost/api/todos', {
        method: 'POST',
        body: JSON.stringify({ title: '' }),
        headers: { 'Content-Type': 'application/json' },
      })
    );

    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, 'Add a title before saving.');
  });
});
