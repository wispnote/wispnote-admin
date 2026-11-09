import Api from 'api/client';
import { TCommonResponse } from 'types/common';

import { TAdmin, TLoginRequestParams, TLoginResponse } from './auth.types';

export function requestMe(): Promise<TCommonResponse<TAdmin>> {
  return Api.get<TAdmin>('/api/auth/me');
}

export function requestLogin(
  params: TLoginRequestParams
): Promise<TCommonResponse<TLoginResponse>> {
  return Api.post<TLoginResponse>('/api/auth/login', params);
}
