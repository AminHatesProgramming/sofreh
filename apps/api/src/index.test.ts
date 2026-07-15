import { describe, expect, it } from 'vitest';
import app from './index';
import type { Env } from './env';

const env: Env = {
  GEMINI_MODEL: 'test-model', ALLOWED_ORIGIN: 'https://aminhatesprogramming.github.io',
  OPEN_FOOD_FACTS_USER_AGENT: 'Sofreh/Test', ENVIRONMENT: 'test',
};

describe('Sofreh Worker safety shell', () => {
  it('serves health without secrets', async () => {
    const response = await app.request('/health', {}, env);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok', service: 'sofreh-api', environment: 'test' });
  });
  it('rejects an unapproved CORS origin', async () => {
    const response = await app.request('/v1/parse-food', { method: 'POST', headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'برنج' }) }, env);
    expect(response.status).toBe(403);
    expect(JSON.stringify(await response.json())).not.toContain('stack');
  });
  it('rejects invalid JSON safely', async () => {
    const response = await app.request('/v1/parse-food', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' }, env);
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: { code: 'INVALID_JSON' } });
  });
  it('validates requests before reporting provider unavailability', async () => {
    const invalid = await app.request('/v1/parse-food', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: '' }) }, env);
    expect(invalid.status).toBe(400);
    const valid = await app.request('/v1/parse-food', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'یک کفگیر برنج' }) }, env);
    expect(valid.status).toBe(503);
    const error = await valid.json() as { error: { code: string; messageFa: string; retryable: boolean } };
    expect(error).toMatchObject({ error: { code: 'PROVIDER_UNAVAILABLE', retryable: true } });
    expect(error.error.messageFa).toMatch(/[\u0600-\u06ff]/u);
    expect(error.error.messageFa).not.toMatch(/[A-Za-z]/u);
  });
  it('rejects declared oversized bodies', async () => {
    const response = await app.request('/v1/parse-label-image', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': String(5 * 1024 * 1024) }, body: '{}' }, env);
    expect(response.status).toBe(413);
  });
});
