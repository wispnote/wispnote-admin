import type { NextFunction, Request, Response } from 'express';

import { ApiErrorCode } from './error-codes.js';
import Logging from './logging.js';

export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly errorCode: ApiErrorCode,
    public readonly errorMessage: string
  ) {
    super(errorMessage);
  }
}

export class ApiHelper {
  static getSuccessfulResponse<TResult>(res: Response, result: TResult): void {
    res.status(200).json({ result });
  }

  static getErrorResponse(
    res: Response,
    statusCode: number,
    errorCode: ApiErrorCode,
    errorMessage: string
  ): void {
    res.status(statusCode).json({ errorCode, errorMessage });
  }

  static invalidRequest(message: string): ApiError {
    return new ApiError(400, ApiErrorCode.INVALID_REQUEST, message);
  }

  static invalidCredentials(): ApiError {
    return new ApiError(422, ApiErrorCode.INVALID_CREDENTIALS, 'Email or password is incorrect.');
  }

  static unauthorized(): ApiError {
    return new ApiError(401, ApiErrorCode.UNAUTHORIZED, 'Authentication required.');
  }

  static notFound(message: string): ApiError {
    return new ApiError(404, ApiErrorCode.NOT_FOUND, message);
  }

  static notFoundHandler(_req: Request, res: Response): void {
    ApiHelper.getErrorResponse(res, 404, ApiErrorCode.NOT_FOUND, 'Not found.');
  }

  static rateLimitHandler(_req: Request, res: Response): void {
    ApiHelper.getErrorResponse(
      res,
      429,
      ApiErrorCode.TOO_MANY_REQUESTS,
      'Too many attempts. Try again in a minute.'
    );
  }

  static errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
    if (error instanceof ApiError) {
      ApiHelper.getErrorResponse(res, error.statusCode, error.errorCode, error.errorMessage);
      return;
    }

    const statusCode =
      (error as { statusCode?: number; status?: number }).statusCode ??
      (error as { status?: number }).status;

    if (statusCode && statusCode >= 400 && statusCode < 500) {
      ApiHelper.getErrorResponse(
        res,
        statusCode,
        ApiErrorCode.INVALID_REQUEST,
        'Invalid request data provided.'
      );
      return;
    }

    Logging.error('Unhandled error', error);
    ApiHelper.getErrorResponse(
      res,
      500,
      ApiErrorCode.GENERIC_ERROR,
      'An unexpected error occurred. Please try again later.'
    );
  }
}
