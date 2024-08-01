import type {
  APIGatewayEvent,
  Context,
  ProxyCallback,
  ProxyResult,
} from 'aws-lambda';

import type { ErrorResult } from './errors';

// Type aliases to hide the 'aws-lambda' package and have consistent, short naming.
export type ApiCallback = ProxyCallback;
export type ApiContext = Context;
export type ApiEvent = APIGatewayEvent & {
  jwsData?: {
    [key: string]: any;
  };
};
export type ApiHandler = (
  event: ApiEvent,
  context: Context,
  callback: ApiCallback,
) => void; // Same as ProxyHandler, but requires callback.
export type ApiResponse = ProxyResult;

export interface ErrorResponseBody {
  message: string;
  error: ErrorResult;
}

export interface GenericResponse {
  data: {
    message: string;
  };
}

export interface PaginationKeys {
  count: number;
  offset: number;
  limit: number;
  orderBy: 'createdAt' | 'updatedAt';
  order: 'ASC' | 'DESC';
}
