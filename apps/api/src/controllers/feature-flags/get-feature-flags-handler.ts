import type { Request, Response } from 'express';

import { FeatureFlagClient } from '../../clients/feature-flag-client.js';
import type { TFeatureFlag } from '../../models/feature-flag-model.js';
import { ApiHelper } from '../../utils/api-helper.js';

const getFeatureFlagsHandler = async (_req: Request, res: Response): Promise<void> => {
  const featureFlags = await FeatureFlagClient.getFeatureFlags();

  ApiHelper.getSuccessfulResponse<TFeatureFlag[]>(res, featureFlags);
};

export default getFeatureFlagsHandler;
