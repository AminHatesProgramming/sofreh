import type { Context } from 'hono';
import type { z } from 'zod';
import { safeError } from './errors';

export async function readValidatedJson<T extends z.ZodType>(c: Context, schema: T): Promise<z.output<T> | Response> {
  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json(safeError('INVALID_JSON', 'ساختار درخواست معتبر نیست.'), 400);
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return c.json(safeError('VALIDATION_ERROR', 'اطلاعات فرستاده‌شده کامل یا معتبر نیست.'), 400);
  return parsed.data;
}
