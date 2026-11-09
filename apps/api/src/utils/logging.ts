import chalk from 'chalk';
import type { NextFunction, Request, Response } from 'express';

function timestamp(): string {
  return `[${new Date().toISOString()}]`;
}

export default class Logging {
  static info(message: string, meta?: unknown): void {
    console.log(chalk.blue(timestamp()), chalk.blueBright(message), meta ?? '');
  }

  static warning(message: string, meta?: unknown): void {
    console.log(chalk.yellow(timestamp()), chalk.yellowBright(message), meta ?? '');
  }

  static error(message: string, error?: unknown): void {
    console.error(chalk.red(timestamp()), chalk.redBright(message), error ?? '');
  }

  static requestLogger(req: Request, res: Response, next: NextFunction): void {
    const startedAt = Date.now();
    res.on('finish', () => {
      const line = `${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - startedAt}ms`;
      if (res.statusCode >= 500) {
        Logging.error(line);
      } else if (res.statusCode >= 400) {
        Logging.warning(line);
      } else {
        Logging.info(line);
      }
    });
    next();
  }
}
