import express from 'express';
import rateLimit from 'express-rate-limit';

import getMeHandler from '../controllers/auth/get-me-handler.js';
import postLoginHandler from '../controllers/auth/post-login-handler.js';
import { ApiHelper } from '../utils/api-helper.js';
import { isAuth } from '../utils/authentication-helper.js';

const loginRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: ApiHelper.rateLimitHandler,
});

const authRouter = express.Router();

authRouter.post('/login', loginRateLimit, postLoginHandler);
authRouter.get('/me', isAuth, getMeHandler);

export default authRouter;
