import type Stripe from 'stripe';

import { ErrorCode } from '../../shared/error-codes';
import { ConflictResult, NotFoundResult } from '../../shared/errors';
import { StripeService } from '../../shared/stripe.service';
import type { UserRepository } from './user.repository';
import type { User, ValidatedUser } from './user.types';

export class UserService {
  public constructor(private readonly repo: UserRepository) {}

  public async create(data: ValidatedUser): Promise<User> {
    const checks = [
      { field: 'id', value: data.id, message: 'User already exists' },
      { field: 'email', value: data.email, message: 'Email already exists' },
      {
        field: 'phone',
        value: data.phone,
        message: 'Phone number already exists',
      },
      { field: 'ssn', value: data.ssn, message: 'SSN already exists' },
    ];

    const results = await Promise.all(
      checks.map((check) => this.repo.get({ [check.field]: check.value })),
    );

    const conflictIndex = results.findIndex((result) => result);

    if (conflictIndex >= 0) {
      throw new ConflictResult(
        ErrorCode.Conflict,
        checks[conflictIndex].message,
      );
    }

    let stripeId: string | null = null;
    try {
      const stripeService = new StripeService();
      const stripeCustomer: Stripe.Customer =
        await stripeService.createCustomer({
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          phone: data.phone,
        });
      stripeId = stripeCustomer.id;
    } catch (stripeError: any) {
      console.log('[ STRIPE ERROR ]', stripeError.message);
    }

    return this.repo.create({ ...data, stripeId });
  }

  public async get(where: { id?: string; stripeId?: string }): Promise<User> {
    const user: User = await this.repo.get(where);
    if (!user) {
      throw new NotFoundResult(ErrorCode.NotFound, `user not found`);
    }
    return user;
  }

  public async update(
    data: Partial<
      ValidatedUser & {
        bitdefenderId?: string;
        bitdefenderStatus?: string;
        bitdefenderSubscriptionStatus?: string;
        identityIqStatus?: string;
        identityIqSubscriptionStatus?: string;
      }
    >,
    where: { id: string },
  ): Promise<User> {
    await this.repo.update(data, where);
    return this.repo.get(where);
  }

  public async destroy(where: { id: string }): Promise<void> {
    await this.repo.destroy(where);
  }
}
