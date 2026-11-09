import type { Request, Response } from 'express';
import { z } from 'zod';

import type { TLoginResponse } from '../../models/admin-model.js';
import { ApiHelper } from '../../utils/api-helper.js';
import { generateAuthenticationToken } from '../../utils/authentication-helper.js';
import { config } from '../../utils/config.js';
import { HashingHelper } from '../../utils/hashing-helper.js';
import Logging from '../../utils/logging.js';
import { parseBody } from '../../utils/validation-helper.js';

const postLoginSchema = z.object({
  email: z.string().trim().min(1, 'Email is required.').email('Email is not valid.'),
  password: z.string().min(1, 'Password is required.'),
});

const postLoginHandler = async (req: Request, res: Response): Promise<void> => {
  const params = parseBody(postLoginSchema, req.body);
  const email = params.email.toLowerCase();
  const isKnownEmail = email === config.admin.email;
  const isPasswordValid = await HashingHelper.comparePassword(
    params.password,
    isKnownEmail ? config.admin.passwordHash : null
  );

  if (!isPasswordValid) {
    Logging.warning('Admin login rejected', { email });
    throw ApiHelper.invalidCredentials();
  }

  const token = generateAuthenticationToken({ email });
  Logging.info('Admin login completed', { email });

  ApiHelper.getSuccessfulResponse<TLoginResponse>(res, { email, token });
};

export default postLoginHandler;
