import { TCommonResponse, TErrorResponse } from 'types/common';

import { getToken } from './token';

const GENERIC_ERROR: Omit<TErrorResponse, 'status'> = {
  errorCode: 'GENERIC_ERROR',
  errorMessage: 'An unexpected error occurred. Please try again later.',
};

const NETWORK_ERROR: TErrorResponse = {
  status: 0,
  errorCode: 'GENERIC_ERROR',
  errorMessage: 'Could not reach the admin API. Check your connection and try again.',
};

async function request<TResult>(
  url: string,
  init: RequestInit = {}
): Promise<TCommonResponse<TResult>> {
  const headers = new Headers(init.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = getToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, { ...init, headers });
  } catch {
    throw NETWORK_ERROR;
  }

  if (!response.ok) {
    const body = await response.json().catch(() => GENERIC_ERROR);
    const error: TErrorResponse = { status: response.status, ...GENERIC_ERROR, ...body };
    throw error;
  }

  return response.json();
}

const Api = {
  get<TResult>(url: string) {
    return request<TResult>(url);
  },
  post<TResult>(url: string, data?: object) {
    return request<TResult>(url, { method: 'POST', body: JSON.stringify(data ?? {}) });
  },
  put<TResult>(url: string, data?: object) {
    return request<TResult>(url, { method: 'PUT', body: JSON.stringify(data ?? {}) });
  },
};

export default Api;
