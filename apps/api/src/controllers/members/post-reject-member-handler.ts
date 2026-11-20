import type { Request, Response } from 'express';
import { z } from 'zod';

import { MailClient } from '../../clients/mail-client.js';
import { MemberClient } from '../../clients/member-client.js';
import { MemberAccessStatus, type TMember } from '../../models/member-model.js';
import { ApiHelper } from '../../utils/api-helper.js';
import Logging from '../../utils/logging.js';
import { parseBody } from '../../utils/validation-helper.js';

const REJECTED_MAIL_SUBJECT = 'Your WispNote account request';
const REJECTED_MAIL_BODY =
  'WispNote’s test is open to a small group for now, and we could not approve your account.';

const postRejectMemberSchema = z.object({
  id: z.uuid('Member id is not valid.'),
});

const postRejectMemberHandler = async (req: Request, res: Response): Promise<void> => {
  const params = parseBody(postRejectMemberSchema, req.params);
  const member = await MemberClient.updateAccessStatus(params.id, MemberAccessStatus.REJECTED);

  if (!member) {
    throw ApiHelper.notFound('Member not found.');
  }

  Logging.info('Member rejected', { id: member.id, email: member.email });
  await MailClient.send({
    to: member.email,
    subject: REJECTED_MAIL_SUBJECT,
    body: REJECTED_MAIL_BODY,
  });

  ApiHelper.getSuccessfulResponse<TMember>(res, member);
};

export default postRejectMemberHandler;
