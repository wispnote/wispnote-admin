import { useState } from 'react';
import { Alert, Card, Table, Tabs } from 'antd';

import { TMemberAccessStatus, useGetMembers } from 'api/members';

import { MEMBERS_COLUMNS, MEMBERS_DEFAULT_STATUS, MEMBERS_TAB_ITEMS } from './Members.constants';

function Members() {
  const [status, setStatus] = useState<TMemberAccessStatus>(MEMBERS_DEFAULT_STATUS);
  const { members, isLoading, error } = useGetMembers(status);

  function handleTabChange(key: string) {
    setStatus(key as TMemberAccessStatus);
  }

  return (
    <Card title="Members">
      <Tabs activeKey={status} items={MEMBERS_TAB_ITEMS} onChange={handleTabChange} />
      {error && <Alert type="error" message={error.errorMessage} showIcon />}
      <Table
        rowKey="id"
        columns={MEMBERS_COLUMNS}
        dataSource={members}
        loading={isLoading}
        pagination={false}
      />
    </Card>
  );
}

export default Members;
