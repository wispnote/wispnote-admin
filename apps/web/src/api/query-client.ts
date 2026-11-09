import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import { TErrorResponse } from 'types/common';

import authQueryKeys from './auth/auth.queries';
import { clearToken } from './token';

function handleRequestError(error: unknown) {
  if ((error as TErrorResponse).status !== 401) {
    return;
  }
  clearToken();
  queryClient.setQueryData(authQueryKeys.me(), null);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
  queryCache: new QueryCache({ onError: handleRequestError }),
  mutationCache: new MutationCache({ onError: handleRequestError }),
});

export default queryClient;
