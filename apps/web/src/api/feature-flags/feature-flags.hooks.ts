import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { TCommonResponse, TErrorResponse } from 'types/common';

import featureFlagsQueryKeys from './feature-flags.queries';
import { requestFeatureFlags, requestUpdateFeatureFlag } from './feature-flags.requests';
import { TFeatureFlag, TUpdateFeatureFlagRequestParams } from './feature-flags.types';

export function useGetFeatureFlags() {
  const { data, isLoading, error } = useQuery<TCommonResponse<TFeatureFlag[]>, TErrorResponse>({
    queryKey: featureFlagsQueryKeys.list(),
    queryFn: requestFeatureFlags,
  });

  return {
    featureFlags: data?.result ?? [],
    isLoading,
    error,
  };
}

export function useUpdateFeatureFlag({
  onError,
}: { onError?: (error: TErrorResponse) => void } = {}) {
  const queryClient = useQueryClient();

  const { mutate: updateFeatureFlag, isPending } = useMutation<
    TCommonResponse<TFeatureFlag>,
    TErrorResponse,
    TUpdateFeatureFlagRequestParams
  >({
    mutationFn: requestUpdateFeatureFlag,
    onSettled: () => queryClient.invalidateQueries({ queryKey: featureFlagsQueryKeys.all }),
    onError,
  });

  return {
    updateFeatureFlag,
    isPending,
  };
}
