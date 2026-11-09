import fs from 'node:fs';
import path from 'node:path';
import express, { type Express, type Request, type Response } from 'express';

import { config } from './config.js';
import Logging from './logging.js';

const NON_API_PATH = /^(?!\/api(\/|$)).*/;

export function registerWebStatic(app: Express): void {
  const indexPath = path.join(config.webDistPath, 'index.html');

  if (!fs.existsSync(indexPath)) {
    Logging.warning('Web build not found, serving API only', { path: config.webDistPath });
    return;
  }

  app.use(express.static(config.webDistPath, { index: false }));
  app.get(NON_API_PATH, (_req: Request, res: Response) => {
    res.sendFile(indexPath);
  });
}
