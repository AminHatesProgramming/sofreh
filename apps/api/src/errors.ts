import { safeErrorSchema } from '@sofreh/shared';

export function safeError(code: string, messageFa: string, retryable = false) {
  return safeErrorSchema.parse({ error: { code, messageFa, retryable } });
}
