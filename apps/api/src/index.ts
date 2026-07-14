import {
  dailyAdviceRequestSchema,
  imageLabelRequestSchema,
  parseFoodRequestSchema,
  parseLabelTextRequestSchema,
  unknownFoodRequestSchema,
} from '@sofreh/shared';
import { Hono, type Context } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { timeout } from 'hono/timeout';
import type { Env } from './env';
import { safeError } from './errors';
import { corsGuard, rateLimit } from './middleware';
import { readValidatedJson } from './validation';

type Bindings = { Bindings: Env };
const app = new Hono<Bindings>();

app.use('*', corsGuard);
app.use('*', bodyLimit({ maxSize: 4 * 1024 * 1024, onError: (c) => c.json(safeError('BODY_TOO_LARGE', 'حجم درخواست بیشتر از حد مجاز است.'), 413) }));
app.use('*', timeout(12_000));
app.use('*', rateLimit);

app.get('/health', (c) => c.json({ status: 'ok', service: 'sofreh-api', environment: c.env.ENVIRONMENT }));

const unavailable = (c: Context<Bindings>) =>
  c.json(safeError('PROVIDER_UNAVAILABLE', 'این قابلیت آنلاین هنوز در دسترس نیست؛ ثبت دستی غذا بدون اینترنت ادامه دارد.', true), 503);

app.post('/v1/parse-food', async (c) => {
  const value = await readValidatedJson(c, parseFoodRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});
app.post('/v1/parse-label-text', async (c) => {
  const value = await readValidatedJson(c, parseLabelTextRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});
app.post('/v1/parse-label-image', async (c) => {
  const value = await readValidatedJson(c, imageLabelRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});
app.post('/v1/estimate-unknown-food', async (c) => {
  const value = await readValidatedJson(c, unknownFoodRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});
app.post('/v1/generate-daily-advice', async (c) => {
  const value = await readValidatedJson(c, dailyAdviceRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});
app.post('/v1/generate-meal-options', async (c) => {
  const value = await readValidatedJson(c, dailyAdviceRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});
app.post('/v1/explain-daily-summary', async (c) => {
  const value = await readValidatedJson(c, dailyAdviceRequestSchema);
  if (value instanceof Response) return value;
  return unavailable(c);
});

app.notFound((c) => c.json(safeError('NOT_FOUND', 'مسیر درخواستی پیدا نشد.'), 404));
app.onError((_error, c) => c.json(safeError('INTERNAL_ERROR', 'سرویس موقتاً پاسخ‌گو نیست؛ کمی بعد دوباره تلاش کن.', true), 500));

export default app;
