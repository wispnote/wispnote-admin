import { Card, Typography } from 'antd';

import { useGetMe } from 'api/auth';

function Overview() {
  const { admin } = useGetMe();

  return (
    <Card title="Overview">
      <Typography.Paragraph>Signed in as {admin?.email}.</Typography.Paragraph>
      <Typography.Paragraph type="secondary">
        Metrics, access requests and feature flags land here next.
      </Typography.Paragraph>
    </Card>
  );
}

export default Overview;
