export type TApiErrorCode =
  | 'INVALID_REQUEST'
  | 'INVALID_CREDENTIALS'
  | 'UNAUTHORIZED'
  | 'NOT_FOUND'
  | 'TOO_MANY_REQUESTS'
  | 'GENERIC_ERROR';

export type TCommonResponse<TResult> = {
  result: TResult;
};

export type TErrorResponse = {
  status: number;
  errorCode: TApiErrorCode | null;
  errorMessage: string;
};
