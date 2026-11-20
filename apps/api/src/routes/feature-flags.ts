import express from 'express';

import getFeatureFlagsHandler from '../controllers/feature-flags/get-feature-flags-handler.js';
import putFeatureFlagHandler from '../controllers/feature-flags/put-feature-flag-handler.js';
import { isAuth } from '../utils/authentication-helper.js';

const featureFlagsRouter = express.Router();

featureFlagsRouter.get('/', isAuth, getFeatureFlagsHandler);
featureFlagsRouter.put('/:name', isAuth, putFeatureFlagHandler);

export default featureFlagsRouter;
