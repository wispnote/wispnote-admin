import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { TCommonResponse, TErrorResponse } from 'types/common';

import membersQueryKeys from './members.queries';
import { requestApproveMember, requestMembers, requestRejectMember } from './members.requests';
import { TMember, TMemberAccessStatus } from './members.types';

export function useGetMembers(status: TMemberAccessStatus) {
  const { data, isLoading, error } = useQuery<TCommonResponse<TMember[]>, TErrorResponse>({
    queryKey: membersQueryKeys.list(status),
    queryFn: () => requestMembers(status),
  });

  return {
    members: data?.result ?? [],
    isLoading,
    error,
  };
}

export function useApproveMember({ onError }: { onError?: (error: TErrorResponse) => void } = {}) {
  const queryClient = useQueryClient();

  const { mutate: approveMember, isPending } = useMutation<
    TCommonResponse<TMember>,
    TErrorResponse,
    string
  >({
    mutationFn: requestApproveMember,
    onSettled: () => queryClient.invalidateQueries({ queryKey: membersQueryKeys.all }),
    onError,
  });

  return {
    approveMember,
    isPending,
  };
}

export function useRejectMember({ onError }: { onError?: (error: TErrorResponse) => void } = {}) {
  const queryClient = useQueryClient();

  const { mutate: rejectMember, isPending } = useMutation<
    TCommonResponse<TMember>,
    TErrorResponse,
    string
  >({
    mutationFn: requestRejectMember,
    onSettled: () => queryClient.invalidateQueries({ queryKey: membersQueryKeys.all }),
    onError,
  });

  return {
    rejectMember,
    isPending,
  };
}
