import Stripe from 'stripe';

import env from '../config/env';

export class StripeService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(env.STRIPE_PRIVATE_KEY);
  }

  constructEvent(payload: string, signature: string): Stripe.Event {
    return this.stripe.webhooks.constructEvent(
      payload,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
    );
  }

  async createCustomer(
    data: Stripe.CustomerCreateParams,
  ): Promise<Stripe.Customer> {
    console.log('[ STRIPE SERVICE ] createCustomer', data);
    return this.stripe.customers.create(data);
  }

  async createCustomerPortalSession(
    data: Stripe.BillingPortal.SessionCreateParams,
  ): Promise<string> {
    console.log('[ STRIPE SERVICE ] createCustomerPortalSession', data);
    const session: Stripe.BillingPortal.Session =
      await this.stripe.billingPortal.sessions.create(data);
    return session.url ?? '';
  }

  async createCheckoutSession(
    data: Stripe.Checkout.SessionCreateParams,
  ): Promise<string> {
    console.log('[ STRIPE SERVICE ] createCheckoutSession', data);
    const session: Stripe.Checkout.Session =
      await this.stripe.checkout.sessions.create(data);
    return session.url ?? '';
  }

  async endTrial(subscriptionId: string): Promise<Stripe.Subscription> {
    console.log('[ STRIPE SERVICE ] endTrial', subscriptionId);
    return this.stripe.subscriptions.update(subscriptionId, {
      trial_end: 'now',
    });
  }
}
