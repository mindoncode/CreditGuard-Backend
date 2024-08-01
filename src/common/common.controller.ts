import {
  CloudFrontClient,
  CreateInvalidationCommand,
} from '@aws-sdk/client-cloudfront';

import env from '../../config/env';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';

export class CommonController {
  public invalidate: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    if (!env.DISTRIBUTION_ID) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'CloudFront Distribution not found.',
        callback,
      );
    }

    const client = new CloudFrontClient();

    const params = {
      DistributionId: env.DISTRIBUTION_ID,
      InvalidationBatch: {
        CallerReference: String(new Date().getTime()),
        Paths: {
          Quantity: 1,
          Items: ['/*'],
        },
      },
    };

    const createInvalidationCommand = new CreateInvalidationCommand(params);

    const response = await client.send(createInvalidationCommand);

    return ResponseBuilder.ok(response, callback);
  };
}
