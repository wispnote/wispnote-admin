import path from 'node:path';
import { z } from 'zod';

const rootEnvPath = path.resolve(import.meta.dirname, '../../../../.env');

try {
  process.loadEnvFile(rootEnvPath);
} catch {
  // No .env file: rely on the process environment.
}

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(8100),
  HOST: z.string().default('127.0.0.1'),
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD_HASH: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`);
  throw new Error(`Invalid environment:\n${issues.join('\n')}`);
}

const env = parsed.data;

export const config = {
  nodeEnv: env.NODE_ENV,
  isProduction: env.NODE_ENV === 'production',
  port: env.PORT,
  host: env.HOST,
  admin: {
    email: env.ADMIN_EMAIL.toLowerCase(),
    passwordHash: env.ADMIN_PASSWORD_HASH,
  },
  jwt: {
    secret: env.JWT_SECRET,
    ttlSeconds: 12 * 60 * 60,
  },
  webDistPath: path.resolve(import.meta.dirname, '../../../web/dist'),
};
