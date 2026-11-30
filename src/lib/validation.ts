import { z } from 'zod';

export const todoIdSchema = z.coerce.number().int().positive();

export const todoTitleSchema = z
  .string()
  .trim()
  .min(1, 'Add a title before saving.')
  .max(200, 'Keep todo titles under 200 characters.');

export const createTodoSchema = z.object({ title: todoTitleSchema });

export const updateTodoSchema = z
  .object({ title: todoTitleSchema.optional(), completed: z.boolean().optional() })
  .refine((value) => value.title !== undefined || value.completed !== undefined, {
    message: 'Provide a title or completion state to update.',
  });

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
