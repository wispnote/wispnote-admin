import type { TableColumnsType } from 'antd';

import { TFeatureFlag } from 'api/feature-flags';

import FeatureFlagSwitch from './views/FeatureFlagSwitch';

export const FEATURE_FLAGS_COLUMNS: TableColumnsType<TFeatureFlag> = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Enabled', key: 'enabled', align: 'right', render: renderSwitch },
];

function renderSwitch(_: unknown, featureFlag: TFeatureFlag) {
  return <FeatureFlagSwitch featureFlag={featureFlag} />;
}
