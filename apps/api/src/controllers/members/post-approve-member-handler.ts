import type { Request, Response } from 'express';
import { z } from 'zod';

import { MailClient } from '../../clients/mail-client.js';
import { MemberClient } from '../../clients/member-client.js';
import { MemberAccessStatus, type TMember } from '../../models/member-model.js';
import { ApiHelper } from '../../utils/api-helper.js';
import Logging from '../../utils/logging.js';
import { parseBody } from '../../utils/validation-helper.js';

const APPROVED_MAIL_SUBJECT = 'Your WispNote account is approved';
const APPROVED_MAIL_BODY =
  'Your WispNote account is approved. Open WispNote and sign in to start saving highlights.';

const postApproveMemberSchema = z.object({
  id: z.uuid('Member id is not valid.'),
});

const postApproveMemberHandler = async (req: Request, res: Response): Promise<void> => {
  const params = parseBody(postApproveMemberSchema, req.params);
  const member = await MemberClient.updateAccessStatus(params.id, MemberAccessStatus.APPROVED);

  if (!member) {
    throw ApiHelper.notFound('Member not found.');
  }

  Logging.info('Member approved', { id: member.id, email: member.email });
  await MailClient.send({
    to: member.email,
    subject: APPROVED_MAIL_SUBJECT,
    body: APPROVED_MAIL_BODY,
  });

  ApiHelper.getSuccessfulResponse<TMember>(res, member);
};

export default postApproveMemberHandler;
