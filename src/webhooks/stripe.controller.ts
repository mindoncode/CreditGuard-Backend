import { SendMessageCommand, SQSClient } from '@aws-sdk/client-sqs';
import type Stripe from 'stripe';

import env from '../../config/env';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { StripeService } from '../../shared/stripe.service';

export class StripeWebhooksController {
  sqsClient: SQSClient;

  public constructor() {
    this.sqsClient = new SQSClient({});
  }

  public webhook: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const signature = event.headers['Stripe-Signature'];

    if (!signature) {
      callback(null, {
        statusCode: 400,
        body: 'Missing signature',
      });
      return;
    }

    try {
      const stripeService = new StripeService();
      const stripeEvent: Stripe.Event = stripeService.constructEvent(
        event.body ?? '',
        signature,
      );

      const sendMessageCommand = new SendMessageCommand({
        QueueUrl: env.STRIPE_WEBHOOK_QUEUE_URL,
        MessageBody: JSON.stringify(stripeEvent),
        MessageGroupId: (stripeEvent.data.object as Stripe.Subscription).id,
        MessageDeduplicationId: stripeEvent.id,
      });

      await this.sqsClient.send(sendMessageCommand);

      callback(null, {
        statusCode: 200,
        body: JSON.stringify({
          received: true,
          message: 'Event enqueued successfully',
        }),
      });
    } catch (error: any) {
      console.error('[ constructEvent error ]', error.message);
      callback(null, {
        statusCode: 400,
        body: `Webhook Error: ${error.message}`,
      });
    }
  };
}
