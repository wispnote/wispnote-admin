import type { Request, Response } from 'express';

import type { TAdmin } from '../../models/admin-model.js';
import { ApiHelper } from '../../utils/api-helper.js';
import { getAuthenticatedAdmin } from '../../utils/authentication-helper.js';

const getMeHandler = (_req: Request, res: Response): void => {
  const admin = getAuthenticatedAdmin(res);
  ApiHelper.getSuccessfulResponse<TAdmin>(res, admin);
};

export default getMeHandler;
