import type { TableColumnsType, TabsProps } from 'antd';

import { TMember, TMemberAccessStatus } from 'api/members';

import { formatDate } from './Members.helpers';
import MemberActions from './views/MemberActions';

export const MEMBERS_DEFAULT_STATUS: TMemberAccessStatus = 'pending';

export const MEMBERS_TAB_ITEMS: TabsProps['items'] = [
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];

export const MEMBERS_COLUMNS: TableColumnsType<TMember> = [
  { title: 'Email', dataIndex: 'email' },
  { title: 'Registered', dataIndex: 'createdAt', render: formatDate },
  { title: 'Email verified', dataIndex: 'emailVerifiedAt', render: formatDate },
  { title: 'Google', dataIndex: 'googleLinked', render: renderGoogleLinked },
  { title: '', key: 'actions', align: 'right', render: renderActions },
];

function renderGoogleLinked(googleLinked: boolean) {
  return googleLinked ? 'Yes' : 'No';
}

function renderActions(_: unknown, member: TMember) {
  return <MemberActions member={member} />;
}
