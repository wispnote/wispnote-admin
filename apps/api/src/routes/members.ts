import express from 'express';

import getMembersHandler from '../controllers/members/get-members-handler.js';
import postApproveMemberHandler from '../controllers/members/post-approve-member-handler.js';
import postRejectMemberHandler from '../controllers/members/post-reject-member-handler.js';
import { isAuth } from '../utils/authentication-helper.js';

const membersRouter = express.Router();

membersRouter.get('/', isAuth, getMembersHandler);
membersRouter.post('/:id/approve', isAuth, postApproveMemberHandler);
membersRouter.post('/:id/reject', isAuth, postRejectMemberHandler);

export default membersRouter;
