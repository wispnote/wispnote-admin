import { Alert, Card, Table } from 'antd';

import { useGetFeatureFlags } from 'api/feature-flags';

import { FEATURE_FLAGS_COLUMNS } from './FeatureFlags.constants';

function FeatureFlags() {
  const { featureFlags, isLoading, error } = useGetFeatureFlags();

  return (
    <Card title="Feature flags">
      {error && <Alert type="error" message={error.errorMessage} showIcon />}
      <Table
        rowKey="name"
        columns={FEATURE_FLAGS_COLUMNS}
        dataSource={featureFlags}
        loading={isLoading}
        pagination={false}
      />
    </Card>
  );
}

export default FeatureFlags;
