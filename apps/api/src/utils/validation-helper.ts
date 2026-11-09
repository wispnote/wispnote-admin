import type { z } from 'zod';

import { ApiHelper } from './api-helper.js';

export function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    throw ApiHelper.invalidRequest(
      parsed.error.issues[0]?.message ?? 'Invalid request data provided.'
    );
  }
  return parsed.data;
}
