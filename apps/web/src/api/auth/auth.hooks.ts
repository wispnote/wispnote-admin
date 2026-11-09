import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { clearToken, getToken, setToken } from 'api/token';
import { TCommonResponse, TErrorResponse } from 'types/common';

import authQueryKeys from './auth.queries';
import { requestLogin, requestMe } from './auth.requests';
import { TAdmin, TLoginRequestParams, TLoginResponse } from './auth.types';

export function useGetMe() {
  const { data, isLoading, error, refetch } = useQuery<
    TCommonResponse<TAdmin> | null,
    TErrorResponse
  >({
    queryKey: authQueryKeys.me(),
    queryFn: requestMe,
    enabled: Boolean(getToken()),
  });

  return {
    admin: data?.result,
    isLoading,
    error,
    refetch,
  };
}

export function useLogin({ onSuccess }: { onSuccess?: () => void } = {}) {
  const queryClient = useQueryClient();

  const {
    mutate: login,
    isPending,
    error,
  } = useMutation<TCommonResponse<TLoginResponse>, TErrorResponse, TLoginRequestParams>({
    mutationFn: requestLogin,
    onSuccess: (response) => {
      setToken(response.result.token);
      queryClient.setQueryData<TCommonResponse<TAdmin>>(authQueryKeys.me(), {
        result: { email: response.result.email },
      });
      onSuccess?.();
    },
  });

  return {
    login,
    isPending,
    error,
  };
}

export function useLogout({ onSuccess }: { onSuccess?: () => void } = {}) {
  const queryClient = useQueryClient();

  function logout() {
    clearToken();
    onSuccess?.();
    queryClient.clear();
  }

  return {
    logout,
  };
}
