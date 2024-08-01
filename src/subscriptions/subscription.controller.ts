import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { SubscriptionService } from './subscription.service';
import type {
  GetSubscriptionResult,
  SessionResult,
  Subscription,
  ValidatedCustomerPortalSessionParams,
} from './subscription.types';
import { SubscriptionResponseEntity } from './subscription.types';
import {
  validateCheckoutSessionParams,
  validateCustomerPortalSessionParams,
} from './subscription.validator';

export class SubscriptionController {
  public constructor(private readonly service: SubscriptionService) {}

  public get: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const subscription: Subscription = await this.service.get({
      userId: claims.sub,
    });

    if (!subscription.id) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'No subscription found.',
        callback,
      );
    }

    return ResponseBuilder.ok<GetSubscriptionResult>(
      {
        data: new SubscriptionResponseEntity(subscription, 'me'),
      },
      callback,
    );
  };

  public createCustomerPortalSession: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const customerPortalSessionParams: ValidatedCustomerPortalSessionParams =
      await validateCustomerPortalSessionParams(body);

    const sessionUrl: string = await this.service.createCustomerPortalSession(
      claims.sub,
      customerPortalSessionParams,
    );

    return ResponseBuilder.ok<SessionResult>(
      {
        data: { url: sessionUrl },
      },
      callback,
    );
  };

  public createCheckoutSession: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const validatedCheckoutSessionParams =
      await validateCheckoutSessionParams(body);

    const sessionUrl: string = await this.service.createCheckoutSession(
      claims.sub,
      validatedCheckoutSessionParams,
    );

    return ResponseBuilder.ok<SessionResult>(
      {
        data: { url: sessionUrl },
      },
      callback,
    );
  };

  public endSubscriptionTrial: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    await this.service.endSubscriptionTrial(claims.sub);

    return ResponseBuilder.ok(
      {
        data: {},
      },
      callback,
    );
  };
}
