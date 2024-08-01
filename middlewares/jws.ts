import type { Signature } from 'jws';
import * as jws from 'jws';
import type * as middy from 'middy';

import type { ApiEvent, ApiResponse } from '../shared/api.interfaces';

export const decode = (): middy.MiddlewareObject<ApiEvent, ApiResponse> => {
  return {
    before: async (request): Promise<void> => {
      const { event } = request;
      const signature = event.headers['x-api-key'] ?? '';
      try {
        const data: Signature | null = jws.decode(signature);
        console.log('[ Signature data ]', data);
        event.jwsData = JSON.parse(data?.payload ?? '{}');
      } catch (error: any) {
        console.log('failed-jws-decode: ', error.message, signature);
        console.log('[ EVENT ]', JSON.stringify(event));
      }
    },
  };
};
