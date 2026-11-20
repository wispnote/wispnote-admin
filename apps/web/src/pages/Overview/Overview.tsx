import { Card, Typography } from 'antd';

import { useGetMe } from 'api/auth';

function Overview() {
  const { admin } = useGetMe();

  return (
    <Card title="Overview">
      <Typography.Paragraph>Signed in as {admin?.email}.</Typography.Paragraph>
      <Typography.Paragraph type="secondary">
        Approve or reject new accounts under Members. Turn approval on or off under Feature flags.
      </Typography.Paragraph>
    </Card>
  );
}

export default Overview;
