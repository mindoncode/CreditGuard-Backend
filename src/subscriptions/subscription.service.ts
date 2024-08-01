import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { StripeService } from '../../shared/stripe.service';
import type { UserService } from '../user/user.service';
import type { User } from '../user/user.types';
import type { SubscriptionRepository } from './subscription.repository';
import type { Subscription } from './subscription.types';

export class SubscriptionService {
  public constructor(
    private readonly userService: UserService,
    private readonly repo: SubscriptionRepository,
  ) {}

  public async create(data: {
    [key: string]: string | boolean | number | null;
  }): Promise<void> {
    let subscriptionToCreate = { ...data };
    if (data.userId) {
      try {
        const user = await this.userService.get({
          stripeId: data.userId as string,
        });
        subscriptionToCreate = { ...subscriptionToCreate, userId: user.id };
      } catch (e) {
        // do nothing
        return;
      }
    }
    await this.repo.create(subscriptionToCreate);
  }

  public async upsert(data: {
    [key: string]: string | boolean | number | object | null;
  }): Promise<void> {
    let subscriptionToCreate = { ...data };
    if (data.userId) {
      try {
        const user = await this.userService.get({
          stripeId: data.userId as string,
        });
        subscriptionToCreate = { ...subscriptionToCreate, userId: user.id };
      } catch (e) {
        // do nothing
        return;
      }
    }
    await this.repo.upsert(subscriptionToCreate);
  }

  public async get(where: { userId: string }): Promise<Subscription> {
    return this.repo.get(where);
  }

  public async update(
    data: {
      [key: string]: string | boolean | number | null;
    },
    where: { id: string },
  ): Promise<void> {
    await this.repo.update(data, where);
  }

  public async delete(where: { id: string }): Promise<void> {
    await this.repo.delete(where);
  }

  public async createCustomerPortalSession(
    userId: string,
    params: { returnUrl: string },
  ) {
    const user: User = await this.userService.get({ id: userId });
    if (!user.stripeId) {
      throw new InternalServerErrorResult(
        ErrorCode.Unknown,
        `stripe customer not found`,
      );
    }
    const stripeService = new StripeService();
    return stripeService.createCustomerPortalSession({
      customer: user.stripeId,
      return_url: params.returnUrl,
    });
  }

  public async createCheckoutSession(
    userId: string,
    params: {
      priceId: string;
      needsTrial?: boolean;
      successUrl: string;
      cancelUrl: string;
    },
  ) {
    const user: User = await this.userService.get({ id: userId });
    if (!user.stripeId) {
      throw new InternalServerErrorResult(
        ErrorCode.Unknown,
        `stripe customer not found`,
      );
    }
    const stripeService = new StripeService();
    return stripeService.createCheckoutSession({
      client_reference_id: user.id.concat(Date.now().toString()),
      customer: user.stripeId,
      mode: 'subscription',
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      line_items: [
        {
          price: params.priceId,
          quantity: 1,
        },
      ],
      ...(params.needsTrial
        ? {
            subscription_data: {
              trial_settings: {
                end_behavior: {
                  missing_payment_method: 'cancel',
                },
              },
              trial_period_days: 7,
            },
          }
        : {}),
    });
  }

  public async endSubscriptionTrial(userId: string) {
    const user: User = await this.userService.get({ id: userId });
    if (!user.stripeId) {
      throw new InternalServerErrorResult(
        ErrorCode.Unknown,
        `stripe customer not found`,
      );
    }
    const subscription: Subscription = await this.repo.get({ userId });
    if (!subscription.id) {
      throw new InternalServerErrorResult(
        ErrorCode.Unknown,
        `subscription not found`,
      );
    } else if (subscription.status !== 'trialing') {
      throw new InternalServerErrorResult(
        ErrorCode.Unknown,
        `trial is already expired`,
      );
    }
    const stripeService = new StripeService();
    return stripeService.endTrial(subscription.id);
  }
}
