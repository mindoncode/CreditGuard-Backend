import type { InferType } from 'yup';

import type { User } from '../user/user.types';
import type {
  checkoutSessionSchema,
  customerPortalSessionSchema,
} from './subscription.schema';

export type Subscription = {
  id: string;
  stripeId: string;
  status: string;
  currentPeriodStart: number;
  currentPeriodEnd: number;
  trialStart: number;
  trialEnd: number;
  cancelAt: number;
  canceledAt: number;
  cancelAtPeriodEnd: number;
  priceId: string;
  productId: string;
  user?: User;
  data: object | null;
  createdAt: Date;
  updatedAt: Date;
};

export type ValidatedCustomerPortalSessionParams = InferType<
  typeof customerPortalSessionSchema
>;
export type ValidatedCheckoutSessionParams = InferType<
  typeof checkoutSessionSchema
>;

export class SubscriptionResponseEntity {
  id: string;

  status: string;

  currentPeriodStart: number;

  currentPeriodEnd: number;

  trialStart: number;

  trialEnd: number;

  cancelAt: number;

  canceledAt: number;

  cancelAtPeriodEnd: number;

  priceId: string;

  productId: string;

  user?: User;

  createdAt: Date;

  updatedAt: Date;

  constructor(subscription: Subscription, _caller: string) {
    this.id = subscription.id;
    this.status = subscription.status;
    this.currentPeriodStart = subscription.currentPeriodStart;
    this.currentPeriodEnd = subscription.currentPeriodEnd;
    this.trialStart = subscription.trialStart;
    this.trialEnd = subscription.trialEnd;
    this.cancelAt = subscription.cancelAt;
    this.canceledAt = subscription.canceledAt;
    this.cancelAtPeriodEnd = subscription.cancelAtPeriodEnd;
    this.priceId = subscription.priceId;
    this.productId = subscription.productId;
    this.user = subscription.user;
    this.createdAt = subscription.createdAt;
    this.updatedAt = subscription.updatedAt;
  }
}

export type GetSubscriptionResult = {
  data: SubscriptionResponseEntity;
};
export type SessionResult = {
  data: {
    url: string;
  };
};
