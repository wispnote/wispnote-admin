import Api from 'api/client';
import { TCommonResponse } from 'types/common';

import { TMember, TMemberAccessStatus } from './members.types';

export function requestMembers(status: TMemberAccessStatus): Promise<TCommonResponse<TMember[]>> {
  return Api.get<TMember[]>(`/api/members?status=${status}`);
}

export function requestApproveMember(id: string): Promise<TCommonResponse<TMember>> {
  return Api.post<TMember>(`/api/members/${id}/approve`);
}

export function requestRejectMember(id: string): Promise<TCommonResponse<TMember>> {
  return Api.post<TMember>(`/api/members/${id}/reject`);
}
