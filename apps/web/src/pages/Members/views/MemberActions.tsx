import { App, Button, Space } from 'antd';

import { useApproveMember, useRejectMember } from 'api/members';
import { TErrorResponse } from 'types/common';

import { TMemberActionsProps } from '../Members.types';

function MemberActions({ member }: TMemberActionsProps) {
  const { message } = App.useApp();

  function handleError(error: TErrorResponse) {
    message.error(error.errorMessage);
  }

  const { approveMember, isPending: isApprovePending } = useApproveMember({ onError: handleError });
  const { rejectMember, isPending: isRejectPending } = useRejectMember({ onError: handleError });

  function handleApprove() {
    approveMember(member.id);
  }

  function handleReject() {
    rejectMember(member.id);
  }

  return (
    <Space>
      {member.accessStatus !== 'approved' && (
        <Button
          type="primary"
          size="small"
          loading={isApprovePending}
          disabled={isRejectPending}
          onClick={handleApprove}>
          Approve
        </Button>
      )}
      {member.accessStatus !== 'rejected' && (
        <Button
          danger
          size="small"
          loading={isRejectPending}
          disabled={isApprovePending}
          onClick={handleReject}>
          Reject
        </Button>
      )}
    </Space>
  );
}

export default MemberActions;
