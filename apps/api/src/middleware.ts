import type { Context, Next } from 'hono';
import type { Env } from './env';
import { faPublic as fa } from '@sofreh/i18n';
import { safeError } from './errors';

type Bindings = { Bindings: Env };

export async function corsGuard(c: Context<Bindings>, next: Next) {
  const origin = c.req.header('Origin');
  const allowed = origin === c.env.ALLOWED_ORIGIN
    || (c.env.ENVIRONMENT === 'development' && Boolean(origin?.match(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/)));
  if (origin && !allowed) return c.json(safeError('CORS_REJECTED', fa.api.corsRejected), 403);
  if (allowed && origin) {
    c.header('Access-Control-Allow-Origin', origin);
    c.header('Vary', 'Origin');
    c.header('Access-Control-Allow-Headers', 'Content-Type');
    c.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  }
  if (c.req.method === 'OPTIONS') return c.body(null, 204);
  await next();
}

export async function rateLimit(c: Context<Bindings>, next: Next) {
  if (c.req.path === '/health' || c.req.method === 'OPTIONS') return next();
  const identity = c.req.header('CF-Connecting-IP') ?? 'local';
  const minute = Math.floor(Date.now() / 60_000);
  const key = `rl:${identity}:${minute}`;
  if (c.env.RATE_LIMIT_KV) {
    const count = Number(await c.env.RATE_LIMIT_KV.get(key) ?? '0');
    if (count >= 20) return c.json(safeError('RATE_LIMITED', fa.api.rateLimited, true), 429);
    await c.env.RATE_LIMIT_KV.put(key, String(count + 1), { expirationTtl: 120 });
  }
  await next();
}
