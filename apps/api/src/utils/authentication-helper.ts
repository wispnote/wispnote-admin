import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import type { TAdmin, TAuthTokenPayload } from '../models/admin-model.js';
import { ApiHelper } from './api-helper.js';
import { config } from './config.js';

const ALGORITHM = 'HS256';

export function generateAuthenticationToken(admin: TAdmin): string {
  const payload: TAuthTokenPayload = { email: admin.email };
  return jwt.sign(payload, config.jwt.secret, {
    algorithm: ALGORITHM,
    expiresIn: config.jwt.ttlSeconds,
  });
}

function readBearerToken(req: Request): string | null {
  const [scheme, token] = req.headers.authorization?.split(' ') ?? [];
  return scheme === 'Bearer' && token ? token : null;
}

function decodeAdmin(token: string): TAdmin | null {
  try {
    const decoded = jwt.verify(token, config.jwt.secret, { algorithms: [ALGORITHM] });
    if (typeof decoded !== 'object' || decoded === null || typeof decoded.email !== 'string') {
      return null;
    }
    if (decoded.email !== config.admin.email) {
      return null;
    }
    return { email: decoded.email };
  } catch {
    return null;
  }
}

export function isAuth(req: Request, res: Response, next: NextFunction): void {
  const token = readBearerToken(req);
  const admin = token ? decodeAdmin(token) : null;

  if (!admin) {
    next(ApiHelper.unauthorized());
    return;
  }

  res.locals.admin = admin;
  next();
}

export function getAuthenticatedAdmin(res: Response): TAdmin {
  const admin = res.locals.admin as TAdmin | undefined;
  if (!admin) {
    throw ApiHelper.unauthorized();
  }
  return admin;
}
