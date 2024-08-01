import { DeleteMessageCommand, SQSClient } from '@aws-sdk/client-sqs';
import type { SQSEvent, SQSHandler } from 'aws-lambda';
import axios from 'axios';
import type Stripe from 'stripe';

import config from '../../config';
import env from '../../config/env';
import { BitdefenderService } from '../../shared/bitdefender.service';
import { IdentityIqService } from '../identityIq/identityIq.service';
import type { SubscriptionService } from '../subscriptions/subscription.service';
import type { UserService } from '../user/user.service';
import type { User } from '../user/user.types';

export class SqsController {
  sqsClient: SQSClient;

  public constructor(
    private readonly userService: UserService,
    private readonly subscriptionService: SubscriptionService,
  ) {
    this.sqsClient = new SQSClient({});
  }

  public processStripeQueue: SQSHandler = async (
    event: SQSEvent,
  ): Promise<void> => {
    for (let i = 0; i < event.Records.length; i++) {
      const record = event.Records[i];

      const stripeEvent: Stripe.Event = JSON.parse(record.body);
      // https://docs.stripe.com/api/events/object
      console.log('[ STRIPE EVENT TYPE ]', stripeEvent.type);
      let subscription: Stripe.Subscription;

      // delete the message from the queue
      try {
        const deleteMessageCommand = new DeleteMessageCommand({
          QueueUrl: config.env.STRIPE_WEBHOOK_QUEUE_URL,
          ReceiptHandle: record.receiptHandle,
        });
        await this.sqsClient.send(deleteMessageCommand);
        console.log('Message deleted successfully', record.messageId);
      } catch (error) {
        console.error('Error deleting message', record.messageId, error);
      }

      switch (stripeEvent.type) {
        // created causes issues when called after updated
        case 'customer.subscription.created': // Occurs whenever a customer is signed up for a new plan.
        case 'customer.subscription.updated': // Occurs whenever a subscription changes (e.g., switching from one plan to another, or changing the status from trial to active).
        case 'customer.subscription.paused': // Occurs whenever a customer's subscription is paused. Only applies when subscriptions enter `status=paused`, not when [payment collection](/docs/billing/subscriptions/pause) is paused.
        case 'customer.subscription.resumed': // Occurs whenever a customer's subscription is no longer paused. Only applies when a `status=paused` subscription is [resumed](/docs/api/subscriptions/resume), not when [payment collection](/docs/billing/subscriptions/pause) is resumed.
          subscription = stripeEvent.data.object as Stripe.Subscription;
          console.log('[ SUBSCRIPTION ]', subscription.id);
          const productId = subscription.items.data[0].price.product as string;
          await this.subscriptionService.upsert({
            id: subscription.id,
            status: subscription.status,
            cancelAt: subscription.cancel_at,
            canceledAt: subscription.canceled_at,
            cancelAtPeriodEnd: subscription.cancel_at_period_end,
            currentPeriodStart: subscription.current_period_start,
            currentPeriodEnd: subscription.current_period_end,
            endedAt: subscription.ended_at,
            trialEnd: subscription.trial_end,
            trialStart: subscription.trial_start,
            priceId: subscription.items.data[0].price.id,
            productId,
            userId: subscription.customer as string,
            data: subscription,
            deletedAt: null,
          });

          // BITDEFENDER
          if (
            env.STRIPE_PRODUCT_IDS.find(
              (stripeProducts) => stripeProducts.productId === productId,
            )?.name !== 'ai-insight'
          ) {
            // user's plan includes bitdefender
            try {
              const bitdefenderService = new BitdefenderService();
              const user: User = await this.userService.get({
                stripeId: subscription.customer as string,
              });

              if (subscription.status === 'active') {
                if (user.bitdefenderSubscriptionStatus === 'not-subscribed') {
                  // user was never created in bitdefender before
                  const bdResponse = await bitdefenderService.createSubscriber({
                    email: user.email,
                    external_subscriber_id: user.id,
                  });
                  await bitdefenderService.assignSubscription(
                    bdResponse.subscriber_id,
                  );
                  await this.userService.update(
                    { bitdefenderSubscriptionStatus: 'subscribed' },
                    { id: user.id },
                  );
                } else if (user.bitdefenderSubscriptionStatus === 'suspended') {
                  // existing user but was suspended unsuspend from BD
                  await bitdefenderService.suspendSubscription(
                    user.bitdefenderId as string,
                    false,
                  );
                  await this.userService.update(
                    { bitdefenderSubscriptionStatus: 'subscribed' },
                    { id: user.id },
                  );
                } else if (user.bitdefenderSubscriptionStatus === 'deleted') {
                  // existing user but new subscription
                  await bitdefenderService.assignSubscription(
                    user.bitdefenderId as string,
                  );
                  await this.userService.update(
                    { bitdefenderSubscriptionStatus: 'subscribed' },
                    { id: user.id },
                  );
                }
              } else if (user.bitdefenderSubscriptionStatus === 'subscribed') {
                // stripe subscription is no longer active
                // existing bitdefender user and was subscribed to bitdefender
                await bitdefenderService.suspendSubscription(
                  user.bitdefenderId as string,
                  true,
                );
                await this.userService.update(
                  { bitdefenderSubscriptionStatus: 'suspended' },
                  { id: user.id },
                );
              }
            } catch (bitdefenderError: any) {
              console.log('[ BITDEFENDER ERROR ]', bitdefenderError.message);
            }
          } else {
            // user's plan does not include bitdefender
            // suspend subscription if exists
            const bitdefenderService = new BitdefenderService();
            const user: User = await this.userService.get({
              stripeId: subscription.customer as string,
            });

            if (user.bitdefenderSubscriptionStatus === 'subscribed') {
              await bitdefenderService.suspendSubscription(
                user.bitdefenderId as string,
                true,
              );
              await this.userService.update(
                { bitdefenderSubscriptionStatus: 'suspended' },
                { id: user.id },
              );
            }
          }

          // IDENTITY-IQ
          if (
            env.STRIPE_PRODUCT_IDS.find(
              (stripeProducts) => stripeProducts.productId === productId,
            )?.type === 'general'
          ) {
            // user's plan includes identityIQ
            try {
              const identityIqService = new IdentityIqService();
              const user: User = await this.userService.get({
                stripeId: subscription.customer as string,
              });

              if (user.identityIqStatus === 'not-created') {
                identityIqService.createSubscriber({});
                // TODO: create identityIQ user
                // await identityIqService.registerUser({
                //   memberEmail: user.email as string,
                // });
                await this.userService.update(
                  {
                    identityIqStatus: 'created',
                    identityIqSubscriptionStatus: 'subscribed',
                  },
                  { id: user.id },
                );
              }
            } catch (identityIqError: any) {
              console.log('[ IDENTITY-IQ ERROR ]', identityIqError.message);
            }
          } else {
            // user's plan does not include identityIQ
            // suspend subscription if exists
            const identityIqService = new IdentityIqService();
            const user: User = await this.userService.get({
              stripeId: subscription.customer as string,
            });

            if (user.identityIqSubscriptionStatus === 'subscribed') {
              try {
                await identityIqService.suspendSubscription({
                  memberEmail: user.email as string,
                });
                await this.userService.update(
                  {
                    identityIqStatus: 'not-created',
                    identityIqSubscriptionStatus: 'suspended',
                  },
                  { id: user.id },
                );
              } catch (identityIqError: any) {
                console.log('[ IDENTITY-IQ ERROR ]', identityIqError.message);
              }
            }
          }
          break;
        case 'customer.subscription.deleted': // Occurs whenever a customer's subscription ends.
          subscription = stripeEvent.data.object as Stripe.Subscription;
          console.log('[ SUBSCRIPTION ]', subscription.id);

          await this.subscriptionService.delete({
            id: subscription.id,
          });

          const user: User = await this.userService.get({
            stripeId: subscription.customer as string,
          });
          if (user.bitdefenderId) {
            // avoid breaking change for existing customers
            const bitdefenderService = new BitdefenderService();
            await bitdefenderService.deleteSubscription(user.bitdefenderId);
            await this.userService.update(
              {
                bitdefenderSubscriptionStatus: 'deleted',
              },
              { id: user.id },
            );
          } else {
            console.log(
              '[ BITDEFENDER DB ERROR ]',
              'User bitdefenderId not found',
            );
          }
          if (user.identityIqSubscriptionStatus === 'subscribed') {
            try {
              const identityIqService = new IdentityIqService();
              await identityIqService.suspendSubscription({
                memberEmail: user.email as string,
              });
              await this.userService.update(
                {
                  identityIqStatus: 'not-created',
                  identityIqSubscriptionStatus: 'deleted',
                },
                { id: user.id },
              );
            } catch (identityIqError: any) {
              console.log('[ IDENTITY-IQ ERROR ]', identityIqError.message);
            }
          }
          break;
        case 'customer.subscription.trial_will_end':
          // Occurs three days before a subscription's trial period is scheduled to end, or when a trial is ended immediately (using `trial_end=now`).
          break;
        default:
          console.log(`Unhandled event type ${stripeEvent.type}`);
      }
    }
  };

  public processDisputeLetterQueue: SQSHandler = async (
    event: SQSEvent,
  ): Promise<void> => {
    for (let i = 0; i < event.Records.length; i++) {
      const record = event.Records[i];

      const letterGeneratorBody: {
        type: string;
        data: [{ [key: string]: any }];
      } = JSON.parse(record.body);

      console.log('[ letterGeneratorBody LOG ]', {
        ...letterGeneratorBody,
        scraper_data: null,
        ...record.messageAttributes,
      });

      // processing was successful, delete the message from the queue
      try {
        const deleteMessageCommand = new DeleteMessageCommand({
          QueueUrl: config.env.DISPUTE_LETTER_QUEUE_URL,
          ReceiptHandle: record.receiptHandle,
        });
        await this.sqsClient.send(deleteMessageCommand);
        console.log('Message deleted successfully', record.messageId);
      } catch (error) {
        console.error(
          'Error deleting message from SQS',
          record.messageId,
          error,
        );
      }

      // ignore promise as we don't want to wait for response
      if (letterGeneratorBody.type === 'LETTER_GENERATE') {
        axios.post(
          `${env.DISPUTE_LETTER_GENERATOR_BASE_URL}/generate`,
          letterGeneratorBody.data,
        );
      } else if (letterGeneratorBody.type === 'LETTER_TONE_MODIFY') {
        axios.post(
          `${env.DISPUTE_LETTER_GENERATOR_BASE_URL}/modify-tone`,
          letterGeneratorBody.data,
        );
      }
    }
  };
}
