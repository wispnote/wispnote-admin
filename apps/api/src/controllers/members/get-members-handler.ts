import type { Request, Response } from 'express';
import { z } from 'zod';

import { MemberClient } from '../../clients/member-client.js';
import { MemberAccessStatus, type TMember } from '../../models/member-model.js';
import { ApiHelper } from '../../utils/api-helper.js';
import { parseBody } from '../../utils/validation-helper.js';

const getMembersSchema = z.object({
  status: z.enum(MemberAccessStatus, 'Status is not valid.'),
});

const getMembersHandler = async (req: Request, res: Response): Promise<void> => {
  const params = parseBody(getMembersSchema, req.query);
  const members = await MemberClient.getMembersByAccessStatus(params.status);

  ApiHelper.getSuccessfulResponse<TMember[]>(res, members);
};

export default getMembersHandler;
