import type { Request, Response } from 'express';
import { z } from 'zod';

import { FeatureFlagClient } from '../../clients/feature-flag-client.js';
import type { TFeatureFlag } from '../../models/feature-flag-model.js';
import { ApiHelper } from '../../utils/api-helper.js';
import { getAuthenticatedAdmin } from '../../utils/authentication-helper.js';
import Logging from '../../utils/logging.js';
import { parseBody } from '../../utils/validation-helper.js';

const putFeatureFlagSchema = z.object({
  enabled: z.boolean('Enabled is required.'),
});

const putFeatureFlagHandler = async (req: Request, res: Response): Promise<void> => {
  const params = parseBody(putFeatureFlagSchema, req.body);
  const featureFlag = await FeatureFlagClient.updateEnabled(
    String(req.params.name),
    params.enabled
  );

  if (!featureFlag) {
    throw ApiHelper.notFound('Feature flag not found.');
  }

  Logging.info('Feature flag updated', { ...featureFlag, by: getAuthenticatedAdmin(res).email });

  ApiHelper.getSuccessfulResponse<TFeatureFlag>(res, featureFlag);
};

export default putFeatureFlagHandler;
