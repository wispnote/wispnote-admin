import type { Request, Response } from 'express';

import { ApiHelper } from '../../utils/api-helper.js';

const getHealthHandler = (_req: Request, res: Response): void => {
  ApiHelper.getSuccessfulResponse(res, { status: 'ok' });
};

export default getHealthHandler;
