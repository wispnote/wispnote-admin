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
  DATABASE_URL: z.string().min(1),
  MAIL_PROVIDER: z.enum(['mock', 'smtp']).default('mock'),
  MAIL_FROM: z.string().default('noreply@wispnote.local'),
  MAIL_FROM_NAME: z.string().default('WispNote'),
  SMTP_HOST: z.string().default('localhost'),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USERNAME: z.string().default(''),
  SMTP_PASSWORD: z.string().default(''),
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
  databaseUrl: env.DATABASE_URL,
  mail: {
    provider: env.MAIL_PROVIDER,
    from: env.MAIL_FROM,
    fromName: env.MAIL_FROM_NAME,
    smtp: {
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      username: env.SMTP_USERNAME,
      password: env.SMTP_PASSWORD,
    },
  },
  webDistPath: path.resolve(import.meta.dirname, '../../../web/dist'),
};
