import type {
  ApiCallback,
  ApiResponse,
  ErrorResponseBody,
} from './api.interfaces';
import { ErrorCode } from './error-codes';
import {
  BadRequestResult,
  ConfigurationErrorResult,
  ConflictResult,
  ErrorResult,
  ForbiddenResult,
  InternalServerErrorResult,
  NotFoundResult,
} from './errors';
import { HttpStatusCode } from './http-status-codes';

/**
 * Contains helper methods to generate a HTTP response.
 */
export class ResponseBuilder {
  public static badRequest(
    code: string,
    description: string,
    callback: ApiCallback,
  ): void {
    const errorResult: BadRequestResult = new BadRequestResult(
      code,
      description,
    );
    ResponseBuilder.returnAs<BadRequestResult>(
      errorResult,
      HttpStatusCode.BadRequest,
      callback,
    );
  }

  public static created<T>(result: T, callback: ApiCallback): void {
    ResponseBuilder.returnAs<T>(result, HttpStatusCode.Created, callback);
  }

  public static conflictRequest(
    code: string,
    description: string,
    callback: ApiCallback,
  ): void {
    const errorResult: ConflictResult = new ConflictResult(code, description);
    ResponseBuilder.returnAs<ConflictResult>(
      errorResult,
      HttpStatusCode.ConflictRequest,
      callback,
    );
  }

  public static configurationError(
    code: string,
    description: string,
    callback: ApiCallback,
  ): void {
    const errorResult: ConfigurationErrorResult = new ConfigurationErrorResult(
      code,
      description,
    );
    ResponseBuilder.returnAs<ConfigurationErrorResult>(
      errorResult,
      HttpStatusCode.ConfigurationError,
      callback,
    );
  }

  public static forbidden(
    code: string,
    description: string,
    callback: ApiCallback,
  ): void {
    const errorResult: ForbiddenResult = new ForbiddenResult(code, description);
    ResponseBuilder.returnAs<ForbiddenResult>(
      errorResult,
      HttpStatusCode.Forbidden,
      callback,
    );
  }

  public static internalServerError(
    code: string,
    description: string,
    callback: ApiCallback,
  ): void {
    const errorResult: NotFoundResult = new NotFoundResult(code, description);
    ResponseBuilder.returnAs<InternalServerErrorResult>(
      errorResult,
      HttpStatusCode.InternalServerError,
      callback,
    );
  }

  public static notFound(
    code: string,
    description: string,
    callback: ApiCallback,
  ): void {
    const errorResult: NotFoundResult = new NotFoundResult(code, description);
    ResponseBuilder.returnAs<NotFoundResult>(
      errorResult,
      HttpStatusCode.NotFound,
      callback,
    );
  }

  public static unknownError(error: Error, callback: ApiCallback): void {
    const errorResult: InternalServerErrorResult =
      new InternalServerErrorResult(ErrorCode.GeneralError, error.message);
    ResponseBuilder.returnAs<InternalServerErrorResult>(
      errorResult,
      HttpStatusCode.InternalServerError,
      callback,
    );
  }

  public static ok<T>(result: T, callback: ApiCallback): void {
    ResponseBuilder.returnAs<T>(result, HttpStatusCode.Ok, callback);
  }

  private static returnAs<T>(
    result: T,
    statusCode: number,
    callback: ApiCallback,
  ): void {
    const bodyObject: ErrorResponseBody | T =
      result instanceof ErrorResult
        ? { message: 'Failed', error: result }
        : result;
    const response: ApiResponse = {
      body: JSON.stringify({ message: 'Success', ...bodyObject }),
      headers: {
        'Access-Control-Allow-Origin': '*', // This is required to make CORS work with AWS API Gateway Proxy Integration.
      },
      statusCode,
    };

    callback(undefined, response);
  }
}
