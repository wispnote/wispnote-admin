import Api from 'api/client';
import { TCommonResponse } from 'types/common';

import { TFeatureFlag, TUpdateFeatureFlagRequestParams } from './feature-flags.types';

export function requestFeatureFlags(): Promise<TCommonResponse<TFeatureFlag[]>> {
  return Api.get<TFeatureFlag[]>('/api/feature-flags');
}

export function requestUpdateFeatureFlag({
  name,
  enabled,
}: TUpdateFeatureFlagRequestParams): Promise<TCommonResponse<TFeatureFlag>> {
  return Api.put<TFeatureFlag>(`/api/feature-flags/${name}`, { enabled });
}
