import { App, Switch } from 'antd';

import { useUpdateFeatureFlag } from 'api/feature-flags';
import { TErrorResponse } from 'types/common';

import { TFeatureFlagSwitchProps } from '../FeatureFlags.types';

function FeatureFlagSwitch({ featureFlag }: TFeatureFlagSwitchProps) {
  const { message } = App.useApp();

  function handleError(error: TErrorResponse) {
    message.error(error.errorMessage);
  }

  const { updateFeatureFlag, isPending } = useUpdateFeatureFlag({ onError: handleError });

  function handleChange(enabled: boolean) {
    updateFeatureFlag({ name: featureFlag.name, enabled });
  }

  return <Switch checked={featureFlag.enabled} loading={isPending} onChange={handleChange} />;
}

export default FeatureFlagSwitch;
